import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import AuthLayout from '@components/user/auth/AuthLayout';
import AuthStatusIcon from '@components/user/auth/AuthStatusIcon';
import AuthSubmitButton from '@components/user/auth/AuthSubmitButton';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { USER_ROUTES } from '@constants/routes';
import type { ResetPasswordRequestState } from '@hooks/user/useResetPasswordRequest';
import type { AuthNoteKind } from '@components/user/auth/AuthField';

const HelpBox = styled.div`
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 28px;
  padding: 16px;
  border-radius: 8px;
  background: ${Color.LIGHT_GREY};
  gap: 4px;
  ${colFlex()}
`;

const HelpTitle = styled.strong`
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
`;

const HelpText = styled.p`
  margin: 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
  line-height: 1.55;
  white-space: pre-line;
`;

const ResendRow = styled.p`
  margin: 20px 0 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  gap: 6px;
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const ResendButton = styled.button`
  padding: 0;
  border: none;
  background: none;
  color: ${Color.TEXT_STRONG};
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: ${Color.KIO_ORANGE};
  }

  &:disabled {
    color: ${Color.TEXT_HINT};
    cursor: default;
  }
`;

const ResendNote = styled.p<{ kind: AuthNoteKind }>`
  margin: 8px 0 0;
  color: ${({ kind }) => (kind === 'error' ? Color.RED : Color.GREEN)};
  font-size: 13px;
  line-height: 1.45;
  text-align: center;
  word-break: keep-all;
`;

interface ResetPasswordSentProps {
  request: ResetPasswordRequestState;
}

function ResetPasswordSent({ request }: ResetPasswordSentProps) {
  const navigate = useNavigate();
  const { sentEmail, resend, resendNote, isSending } = request;

  const handleLoginClick = () => {
    navigate(USER_ROUTES.LOGIN);
  };

  return (
    <AuthLayout
      title="메일을 보냈습니다"
      description={`${sentEmail}로 새 비밀번호를 정하는 링크를 보냈습니다.\n메일의 링크를 눌러 비밀번호를 바꿔 주세요.`}
      icon={<AuthStatusIcon kind="mail" />}
    >
      <HelpBox>
        <HelpTitle>메일이 안 오면</HelpTitle>
        <HelpText>{'스팸함을 먼저 확인해 주세요.\n몇 분이 지나도 없으면 다시 보낼 수 있습니다.'}</HelpText>
      </HelpBox>
      <AuthSubmitButton type="button" onClick={handleLoginClick}>
        로그인으로 돌아가기
      </AuthSubmitButton>
      <ResendRow>
        메일이 안 왔나요?
        <ResendButton type="button" onClick={resend} disabled={isSending}>
          다시 보내기
        </ResendButton>
      </ResendRow>
      {resendNote && (
        <ResendNote kind={resendNote.kind} role="status">
          {resendNote.text}
        </ResendNote>
      )}
    </AuthLayout>
  );
}

export default ResetPasswordSent;
