#!/bin/bash
# 빌드 폴더를 S3에 올리고 CloudFront 경로 함수·캐시를 맞춘 뒤, CloudFront가 새 빌드를 내보내는지 확인한다.
# deploy-dev.yml(dev·preview)과 deploy-prod.yml(prod)이 부른다. 버킷·배포·함수는 환경마다 따로라 아래 값으로 받는다
#   S3_BUCKET  CF_DISTRIBUTION  CF_FUNCTION  CF_DOMAIN  (BUILD_DIR, 기본 build)
set -euo pipefail

BUILD_DIR=${BUILD_DIR:-build}
: "${S3_BUCKET:?}" "${CF_DISTRIBUTION:?}" "${CF_FUNCTION:?}" "${CF_DOMAIN:?}"

HTML_CACHE="public, max-age=0, s-maxage=31536000, must-revalidate"
# HTML에 붙여 올리면 CloudFront 응답에 x-amz-meta-deploy 헤더로 나온다. 이번에 올린 파일이 나가는지 이 값으로 가린다
DEPLOY_ID="${GITHUB_RUN_ID:-local}-$(date +%s)"
ROUTER=$(mktemp)
LIVE_ROUTER=$(mktemp)

# 이 서버가 붙는 CloudFront에도 옛 화면을 담아 둔다. 비어 있으면 캐시를 비우기 전에도 새 파일이 나와 아래 확인이 헛돈다
curl -s --max-time 10 -o /dev/null "https://$CF_DOMAIN/order" || true

# 해시 붙은 파일을 먼저 올려야 새 HTML이 가리키는 파일이 이미 있다. 옛 해시 파일은 지우지 않아 열어 둔 옛 화면도 계속 받는다.
# HTML 등은 CloudFront가 1년 들고 있다가 배포 때 무효화로 바뀐다(브라우저는 매번 확인)
aws s3 sync "$BUILD_DIR/assets" "s3://$S3_BUCKET/assets" --cache-control "public, max-age=31536000, immutable" --only-show-errors
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET" --exclude "assets/*" --cache-control "$HTML_CACHE" --metadata "deploy=$DEPLOY_ID" --only-show-errors

# 경로 함수의 프리렌더 목록은 빌드에서 만들어 바뀌었을 때만 게시한다. 새 페이지 파일을 올린 뒤 게시하고, 빠진 페이지 파일은 게시 뒤에 지운다
node "$(dirname "$0")/render-cloudfront-router.mjs" "$BUILD_DIR" > "$ROUTER"
aws cloudfront get-function --name "$CF_FUNCTION" --stage LIVE "$LIVE_ROUTER" > /dev/null
if ! cmp -s "$ROUTER" "$LIVE_ROUTER"; then
  etag=$(aws cloudfront describe-function --name "$CF_FUNCTION" --query ETag --output text)
  etag=$(aws cloudfront update-function --name "$CF_FUNCTION" --if-match "$etag" \
    --function-config "Comment=$CF_FUNCTION,Runtime=cloudfront-js-2.0" --function-code "fileb://$ROUTER" --query ETag --output text)
  aws cloudfront publish-function --name "$CF_FUNCTION" --if-match "$etag" > /dev/null
  echo "CloudFront 함수 $CF_FUNCTION를 새 프리렌더 목록으로 게시했습니다"
fi
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET" --exclude "assets/*" --delete --cache-control "$HTML_CACHE" --metadata "deploy=$DEPLOY_ID" --only-show-errors

aws cloudfront create-invalidation --distribution-id "$CF_DISTRIBUTION" --paths '/*' > /dev/null

# 캐시 비우기는 몇 초면 적용되지만 완료(Completed) 보고는 20초쯤 걸린다. 보고를 기다리지 않고 새 파일이 나오는지 직접 본다
served=""
for _ in {1..150}; do
  served=$(curl -s --max-time 10 -o /dev/null -D - "https://$CF_DOMAIN/order" | tr -d '\r' | awk 'tolower($1) == "x-amz-meta-deploy:" { print $2 }') || true
  if [ "$served" = "$DEPLOY_ID" ]; then break; fi
  sleep 2
done
if [ "$served" != "$DEPLOY_ID" ]; then
  echo "::error::CloudFront가 이번 배포($DEPLOY_ID)를 내보내지 않습니다 (지금: ${served:-표시 없음})"
  exit 1
fi
aws cloudfront get-function --name "$CF_FUNCTION" --stage LIVE "$LIVE_ROUTER" > /dev/null
if ! cmp -s "$ROUTER" "$LIVE_ROUTER"; then
  echo "::error::CloudFront 함수 $CF_FUNCTION가 이 빌드의 프리렌더 목록과 다릅니다"
  exit 1
fi
echo "✅ CloudFront $CF_DOMAIN 배포 확인 ($DEPLOY_ID)"
