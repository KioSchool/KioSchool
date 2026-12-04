#!/bin/bash
# `미리보기` 라벨이 붙은 열린 PR을 master 위에 차례로(번호순) 합쳐 preview 브랜치를 새로 만든다.
# preview-branch.yml이 부른다. 내용이 바뀌었으면 강제 푸시하고 deploy-dev.yml을 preview 브랜치로 실행한다
# (GITHUB_TOKEN으로 한 푸시는 다른 워크플로를 깨우지 않아서 직접 실행시킨다). 끝으로 라벨 붙은 PR마다 안내 댓글을 고친다.
#
# 로컬에서 합치기만 해 보기 (푸시·댓글·배포 없음). HEAD를 옮기니 따로 clone한 곳에서:
#   DRY_RUN=1 .github/scripts/build-preview-branch.sh
set -euo pipefail

LABEL=${LABEL:-미리보기}
BRANCH=${BRANCH:-preview}
BASE=${BASE:-master}
URL=${URL:-https://preview.dev.kio-school.com}
REPO=${GITHUB_REPOSITORY:-KioSchool/KioSchool}
DRY_RUN=${DRY_RUN:-0}
# 라벨이 빠졌거나 닫힌 PR 번호와 까닭 (preview-branch.yml이 넘겨줌) — 그 PR의 안내 댓글을 고친다
REMOVED_PR=${REMOVED_PR:-}
REMOVED_REASON=${REMOVED_REASON:-}

MARKER='<!-- preview-branch -->'
RUNS_URL="https://github.com/$REPO/actions/workflows/deploy-dev.yml?query=branch%3A$BRANCH"

git fetch --no-tags -q origin "+refs/heads/$BASE:refs/remotes/origin/$BASE"
# preview 브랜치가 없으면(처음이거나 누가 지웠으면) 남은 추적 ref도 지워 새로 푸시하게 한다
git fetch --no-tags -q origin "+refs/heads/$BRANCH:refs/remotes/origin/$BRANCH" 2> /dev/null ||
    git update-ref -d "refs/remotes/origin/$BRANCH" 2> /dev/null || true
git checkout -q --detach "origin/$BASE"

prs=$(gh pr list -R "$REPO" --state open --label "$LABEL" --limit 100 --json number,isCrossRepository,title \
    --jq 'sort_by(.number)[] | [.number, .isCrossRepository, .title] | @tsv')

# 공백으로 구분한 PR 번호 목록
included="" conflicted="" forks=""
while IFS=$'\t' read -r number cross title; do
    [ -n "$number" ] || continue
    # 포크 PR은 넣지 않는다 — preview 브랜치 빌드·배포는 저장소 시크릿을 쓰는데, 그 빌드에서 포크 코드가 돌게 된다
    if [ "$cross" = "true" ]; then
        forks="$forks $number"
        continue
    fi
    git fetch --no-tags -q origin "+refs/pull/$number/head:refs/preview-pr/$number"
    if git merge -q --no-ff --no-edit -m "미리보기: #$number $title" "refs/preview-pr/$number" > /dev/null 2>&1; then
        included="$included $number"
    else
        git merge --abort 2> /dev/null || git reset -q --hard
        conflicted="$conflicted $number"
    fi
done <<< "$prs"

echo "### 들어감:${included:- 없음} / 충돌로 빠짐:${conflicted:- 없음} / 포크라 빠짐:${forks:- 없음}"
git log --oneline --first-parent "origin/$BASE..HEAD"

if [ "$DRY_RUN" = "1" ]; then
    exit 0
fi

old_tree=$(git rev-parse -q --verify "refs/remotes/origin/$BRANCH^{tree}" || true)
if [ "$(git rev-parse 'HEAD^{tree}')" = "$old_tree" ]; then
    echo "### preview 브랜치 내용이 그대로라 푸시·배포하지 않습니다."
else
    git push -q --force origin "HEAD:refs/heads/$BRANCH"
    gh workflow run deploy-dev.yml -R "$REPO" --ref "$BRANCH"
    echo "### ✅ preview 브랜치 푸시, 배포 시작"
fi

# PR에 안내 댓글 하나를 두고 내용이 바뀔 때만 고친다 (새로 만들지 않으려면 셋째 인자 0)
upsert_comment() {
    local number=$1 body="$MARKER"$'\n'"$2" create=${3:-1} ids id
    ids=$(gh api "repos/$REPO/issues/$number/comments" --paginate --jq ".[] | select(.body | startswith(\"$MARKER\")) | .id")
    id=${ids%%$'\n'*}
    if [ -n "$id" ]; then
        if [ "$(gh api "repos/$REPO/issues/comments/$id" --jq .body)" != "$body" ]; then
            gh api -X PATCH "repos/$REPO/issues/comments/$id" -f body="$body" > /dev/null
        fi
    elif [ "$create" = "1" ]; then
        gh api "repos/$REPO/issues/$number/comments" -f body="$body" > /dev/null
    fi
}

pr_links() {
    local list="" n
    for n in "$@"; do list="$list, #$n"; done
    echo "${list#, }"
}

# shellcheck disable=SC2086 # 번호 목록은 일부러 낱개로 펼친다
included_links=$(pr_links $included)
for number in $included; do
    upsert_comment "$number" "**미리보기 반영** — $URL

- 들어간 커밋: $(git rev-parse --short "refs/preview-pr/$number") (이 PR 최신)
- 함께 들어간 PR: $included_links
- 배포 진행: [Actions]($RUNS_URL)

라벨 붙은 PR들이 master 위에 함께 합쳐져 올라감. dev API·DB 사용."
done
for number in $conflicted; do
    upsert_comment "$number" "**미리보기 제외 — 충돌**

- master 또는 먼저 들어간 미리보기 PR(${included_links:-없음})과 겹치는 부분이 있어 합치지 못함
- 충돌을 풀고 푸시하면 다시 시도함"
done
for number in $forks; do
    upsert_comment "$number" "**미리보기 제외 — 포크 PR**

- 미리보기 빌드가 저장소 시크릿을 쓰므로 포크에서 온 PR은 넣지 않음"
done
if [ -n "$REMOVED_PR" ] && [[ " $included $conflicted $forks " != *" $REMOVED_PR "* ]]; then
    upsert_comment "$REMOVED_PR" "**미리보기에서 빠짐** — $REMOVED_REASON" 0
fi
