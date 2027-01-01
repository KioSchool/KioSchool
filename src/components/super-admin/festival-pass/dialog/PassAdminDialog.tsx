import { FormEvent, ReactNode, useState } from 'react';
import styled from '@emotion/styled';
import { toast } from 'react-toastify';
import NewCommonButton from '@components/common/button/NewCommonButton';
import PassModal from '@components/common/modal/PassModal';
import { API_ERROR_CODES } from '@constants/errorCodes';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import { isApiErrorCode } from '@utils/apiError';
import DialogNotice from './DialogNotice';

const DIALOG_WIDTH = 520;

// 다른 팀원이 먼저 처리한 경우라 다시 눌러도 되지 않는다
const STALE_ERROR_CODES = [
  API_ERROR_CODES.FESTIVAL_PASS_REQUEST_ALREADY_HANDLED,
  API_ERROR_CODES.FESTIVAL_PASS_REQUEST_NOT_FOUND,
  API_ERROR_CODES.FESTIVAL_PASS_NOT_FOUND,
];

const Form = styled.form`
  padding: 36px;
  gap: 20px;
  ${colFlex()}

  ${mobileMediaQuery} {
    padding: 28px 24px 24px;
    gap: 18px;
  }
`;

const Heading = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  color: ${Color.TEXT_STRONG};
  font-size: 24px;
  line-height: 1.4;

  ${mobileMediaQuery} {
    font-size: 21px;
  }
`;

const Description = styled.p`
  margin: 0;
  color: ${Color.TEXT_SUBTLE};
  font-size: 15px;
  line-height: 1.5;
`;

const Buttons = styled.div`
  gap: 10px;
  ${rowFlex()}
`;

const DialogButton = styled(NewCommonButton)`
  flex: 1;
  width: auto;
  min-width: 0;
  height: 50px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 700;
`;

const CANCEL_COLORS = { background: Color.WHITE, color: Color.TEXT_DEFAULT, border: `1px solid ${Color.HEAVY_GREY}`, hoverBackground: Color.LIGHT_GREY };

interface PassAdminDialogProps {
  title: string;
  description?: string;
  submitLabel: string;
  cancelLabel?: string;
  canSubmit?: boolean;
  successMessage: string;
  failureMessage: string;
  children?: ReactNode;
  confirmNotice?: string | null;
  onSubmit: () => Promise<unknown>;
  onClose: () => void;
  onDone: () => void;
}

/** 처리하면 목록을 다시 불러오도록 onDone을 부른다. confirmNotice가 있으면 그 안내를 보고 한 번 더 눌러야 처리한다 */
function PassAdminDialog({
  title,
  description,
  submitLabel,
  cancelLabel = '취소',
  canSubmit = true,
  successMessage,
  failureMessage,
  children,
  confirmNotice = null,
  onSubmit,
  onClose,
  onDone,
}: PassAdminDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit || isSubmitting) return;
    if (confirmNotice && !isConfirming) {
      setIsConfirming(true);
      return;
    }

    setIsSubmitting(true);
    onSubmit()
      .then(() => {
        toast.success(successMessage);
        onDone();
      })
      .catch((error) => {
        setIsSubmitting(false);
        notifyActionFailure(error, failureMessage);
        if (isApiErrorCode(error, ...STALE_ERROR_CODES)) onDone();
      });
  };

  return (
    <PassModal title={title} width={DIALOG_WIDTH} onClose={onClose} showCloseButton={false}>
      <Form onSubmit={handleSubmit}>
        <Heading>
          <Title>{title}</Title>
          {description && <Description>{description}</Description>}
        </Heading>
        {isConfirming && confirmNotice ? <DialogNotice isWarning>{confirmNotice}</DialogNotice> : children}
        <Buttons>
          <DialogButton type="button" customColors={CANCEL_COLORS} disabled={isSubmitting} onClick={isConfirming ? () => setIsConfirming(false) : onClose}>
            {isConfirming ? '고치기' : cancelLabel}
          </DialogButton>
          <DialogButton type="submit" disabled={!canSubmit} isLoading={isSubmitting}>
            {submitLabel}
          </DialogButton>
        </Buttons>
      </Form>
    </PassModal>
  );
}

export default PassAdminDialog;
