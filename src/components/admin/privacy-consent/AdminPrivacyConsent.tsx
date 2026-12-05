import { useState } from 'react';
import styled from '@emotion/styled';
import AppContainer from '@components/common/container/AppContainer';
import NewCommonButton from '@components/common/button/NewCommonButton';
import PrivacyConsentFields from '@components/common/privacy/PrivacyConsentFields';
import useAdminUser from '@hooks/admin/useAdminUser';
import { ADMIN_PRIVACY_REFUSAL_NOTICE } from '@constants/data/privacyConsentData';
import { Color, OnboardingColor } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { getApiErrorMessage } from '@utils/apiError';
import AdminWithdrawalNotice from './AdminWithdrawalNotice';

const Container = styled.div`
  width: 500px;
  max-width: calc(100vw - 32px);
  padding: 12px 0 48px;
  gap: 16px;
  ${colFlex({ align: 'center' })}
`;

const Header = styled.div`
  width: 100%;
  margin-bottom: 4px;
  gap: 8px;
  ${colFlex()}
`;

const NewTag = styled.p`
  margin: 0;
  color: ${Color.KIO_ORANGE_DARK};
  font-size: 13px;
  font-weight: 700;
`;

const Title = styled.h1`
  margin: 0;
  color: ${OnboardingColor.TITLE_TEXT};
  font-size: 18px;
  line-height: 1.3;
`;

const Description = styled.p`
  margin: 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 22px;
  white-space: pre-line;
`;

const ErrorMessage = styled.div`
  min-height: 20px;
  color: ${Color.KIO_ORANGE};
  font-size: 13px;
  font-weight: 500;
  text-align: center;
`;

const SUBMIT_FAILURE_MESSAGE = '동의를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';

const CONSENT_DESCRIPTION =
  '가입할 때 개인정보 수집·이용 동의와 만 14세 확인을 받기 시작했습니다.\n전에 가입한 계정도 한 번 동의해 주세요. 수집하는 정보는 가입 때와 같습니다.';

function AdminPrivacyConsent() {
  const { recordPrivacyConsent } = useAdminUser();
  const [isAgeConfirmed, setIsAgeConfirmed] = useState(false);
  const [isPrivacyConsented, setIsPrivacyConsented] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isConsentChecked = isAgeConfirmed && isPrivacyConsented;

  const handleSubmit = async () => {
    if (!isConsentChecked || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      await recordPrivacyConsent();
    } catch (error) {
      setErrorMessage(getApiErrorMessage(error, SUBMIT_FAILURE_MESSAGE));
      setIsSubmitting(false);
    }
  };

  return (
    <AppContainer useFlex={colFlex({ justify: 'center', align: 'center' })} useTitle={false} useFullHeight={true}>
      <Container>
        <Header>
          <NewTag>새로 생긴 동의</NewTag>
          <Title>계속하기 전에 동의가 필요합니다</Title>
          <Description>{CONSENT_DESCRIPTION}</Description>
        </Header>
        <PrivacyConsentFields
          variant="admin"
          isAgeConfirmed={isAgeConfirmed}
          onAgeConfirmedChange={setIsAgeConfirmed}
          isPrivacyConsented={isPrivacyConsented}
          onPrivacyConsentedChange={setIsPrivacyConsented}
          refusalNotice={ADMIN_PRIVACY_REFUSAL_NOTICE}
        />
        <AdminWithdrawalNotice />
        <ErrorMessage role="alert">{errorMessage}</ErrorMessage>
        <NewCommonButton type="button" size={'sm'} disabled={!isConsentChecked || isSubmitting} onClick={handleSubmit}>
          동의하고 계속하기
        </NewCommonButton>
      </Container>
    </AppContainer>
  );
}

export default AdminPrivacyConsent;
