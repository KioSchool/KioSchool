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

const Container = styled.div`
  width: 500px;
  max-width: calc(100vw - 32px);
  padding: 12px 0 48px;
  gap: 20px;
  ${colFlex({ align: 'center' })}
`;

const HeaderArea = styled.div`
  width: 100%;
  gap: 6px;
  ${colFlex({ align: 'start' })}
`;

const Title = styled.h1`
  margin: 0;
  color: ${OnboardingColor.TITLE_TEXT};
  font-size: 18px;
  line-height: 1.2;
`;

const Description = styled.p`
  margin: 0;
  color: ${OnboardingColor.SUBTLE_TEXT};
  font-size: 14px;
  line-height: 1.7;
`;

const ErrorMessage = styled.div`
  min-height: 20px;
  color: ${Color.KIO_ORANGE};
  font-size: 13px;
  font-weight: 500;
  text-align: center;
`;

const SUBMIT_FAILURE_MESSAGE = '동의를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.';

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
        <HeaderArea>
          <Title>개인정보 수집·이용에 동의해 주세요</Title>
          <Description>가입할 때 받지 않았던 동의예요. 한 번 동의하면 다시 묻지 않아요.</Description>
        </HeaderArea>
        <PrivacyConsentFields
          isAgeConfirmed={isAgeConfirmed}
          onAgeConfirmedChange={setIsAgeConfirmed}
          isPrivacyConsented={isPrivacyConsented}
          onPrivacyConsentedChange={setIsPrivacyConsented}
          refusalNotice={ADMIN_PRIVACY_REFUSAL_NOTICE}
        />
        <ErrorMessage role="alert">{errorMessage}</ErrorMessage>
        <NewCommonButton type="button" size={'sm'} disabled={!isConsentChecked || isSubmitting} onClick={handleSubmit}>
          동의하고 계속하기
        </NewCommonButton>
      </Container>
    </AppContainer>
  );
}

export default AdminPrivacyConsent;
