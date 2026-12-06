import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import NewCommonButton from '@components/common/button/NewCommonButton';
import OnboardingHeader from '@components/onboarding/OnboardingHeader';
import { ADMIN_ROUTES } from '@constants/routes';
import { OnboardingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  width: 100%;
  max-width: 880px;
  padding: 12px 0 72px;
  box-sizing: border-box;
  gap: 22px;
  ${colFlex({ align: 'center' })}
`;

const HighlightCard = styled.div`
  width: 100%;
  padding: 28px 24px;
  border: 1.5px solid ${OnboardingColor.STEP_ACTIVE_BORDER};
  border-radius: 24px;
  background: ${OnboardingColor.STEP_ACTIVE_BG};
  box-sizing: border-box;
  gap: 8px;
  ${colFlex({ align: 'start' })}
`;

const StepTitle = styled.div`
  color: ${OnboardingColor.TITLE_TEXT};
  font-size: 20px;
  font-weight: 700;
  line-height: 1.4;
`;

const StepDescription = styled.div`
  color: ${OnboardingColor.BODY_TEXT};
  font-size: 14px;
  line-height: 1.7;
`;

const ActionRow = styled.div`
  width: 100%;
  padding-top: 12px;
  ${rowFlex({ justify: 'start', align: 'center' })}
`;

function HomeOnboarding() {
  const navigate = useNavigate();

  const handleMoveRegisterAccount = () => {
    navigate(ADMIN_ROUTES.REGISTER_ACCOUNT);
  };

  return (
    <Container>
      <OnboardingHeader
        eyebrow="ACCOUNT SETUP"
        title="계좌를 등록하면 주점을 만들 수 있습니다"
        description="등록한 계좌는 손님 주문 화면의 송금 안내에 표시됩니다. 계좌를 등록한 뒤 주점을 만들고 개점 준비를 시작합니다."
      />

      <HighlightCard>
        <StepTitle>계좌 정보를 등록해 주세요</StepTitle>
        <StepDescription>은행과 계좌번호를 입력하고 ‘편집 완료’ 버튼을 누르면 홈으로 돌아와 주점을 만들 수 있습니다.</StepDescription>
        <ActionRow>
          <NewCommonButton type="button" size="sm" onClick={handleMoveRegisterAccount}>
            계좌 등록하러 가기
          </NewCommonButton>
        </ActionRow>
      </HighlightCard>
    </Container>
  );
}

export default HomeOnboarding;
