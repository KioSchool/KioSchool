import styled from '@emotion/styled';
import { OnboardingLocalProgress, PRACTICE_STATUS, Workspace } from '@@types/index';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color, OnboardingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 100%;
  padding: 20px 22px;
  border: 1px solid ${OnboardingColor.STEP_ACTIVE_BORDER};
  border-radius: 18px;
  background: ${OnboardingColor.STEP_ACTIVE_BG};
  box-sizing: border-box;
  gap: 14px;
  ${colFlex({ align: 'stretch' })}
`;

const Title = styled.div`
  color: ${OnboardingColor.TITLE_TEXT};
  font-size: 19px;
  font-weight: 700;
`;

const Summary = styled.dl`
  margin: 0;
  padding: 14px 16px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  background: ${Color.WHITE};
  gap: 8px;
  ${colFlex({ align: 'stretch' })}
`;

const SummaryRow = styled.div`
  gap: 12px;
  ${rowFlex({ align: 'center' })}
`;

const Term = styled.dt`
  width: 72px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
`;

const Value = styled.dd`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 700;
`;

const Description = styled.div`
  color: ${OnboardingColor.BODY_TEXT};
  font-size: 13px;
  line-height: 1.55;
`;

const Actions = styled.div`
  ${rowFlex({ justify: 'start', align: 'center' })}
`;

function getPaymentLabel(workspace: Workspace) {
  if (workspace.workspaceSetting?.usePostpaid) return '나갈 때 한 번에 계산';

  return '주문할 때 송금';
}

function getTableLabel(workspace: Workspace, progress: OnboardingLocalProgress) {
  if (!progress.qrDownloaded) return `${workspace.tableCount}개`;

  return `${workspace.tableCount}개 · QR 다운로드 완료`;
}

function getPracticeLabel(progress: OnboardingLocalProgress) {
  if (progress.practice?.status !== PRACTICE_STATUS.DONE) return '건너뜀';

  return `주문 ${progress.practice.handledOrderCount}건 처리 · 연습 주문 취소됨`;
}

interface OnboardingDoneCardProps {
  workspace: Workspace;
  progress: OnboardingLocalProgress;
  onMoveDashboard: () => void;
}

function OnboardingDoneCard({ workspace, progress, onMoveDashboard }: OnboardingDoneCardProps) {
  const rows = [
    ['계산 방식', getPaymentLabel(workspace)],
    ['테이블', getTableLabel(workspace, progress)],
    ['상품', `${workspace.products.length}개`],
    ['개점 연습', getPracticeLabel(progress)],
  ];

  return (
    <Container>
      <Title>준비한 내용</Title>
      <Summary>
        {rows.map(([term, value]) => (
          <SummaryRow key={term}>
            <Term>{term}</Term>
            <Value>{value}</Value>
          </SummaryRow>
        ))}
      </Summary>
      <Description>축제 당일에는 ‘실시간 주문 조회’와 ‘실시간 테이블 관리’ 화면에서 주문과 테이블을 관리합니다.</Description>
      <Actions>
        <NewCommonButton type="button" size="xs" color="kio_orange" onClick={onMoveDashboard}>
          대시보드로 가기
        </NewCommonButton>
      </Actions>
    </Container>
  );
}

export default OnboardingDoneCard;
