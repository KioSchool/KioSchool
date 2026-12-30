import styled from '@emotion/styled';
import { FormEvent, useState } from 'react';
import type { FestivalPassRequest } from '@@types/festivalPass';
import useFestivalPassRequest from '@hooks/admin/useFestivalPassRequest';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { notifyActionFailure } from '@utils/actionFailure';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import PassModal from '@components/admin/festival-pass/common/PassModal';

const MODAL_WIDTH = 560;
const NAME_MAX_LENGTH = 50;

const Form = styled.form`
  padding: 32px;
  gap: 16px;
  ${colFlex()}
`;

const Title = styled.h2`
  margin: 0;
  font-size: 22px;
  line-height: 1.4;
`;

const Description = styled.p`
  margin: 0;
  color: ${FestivalPassColor.SUB_TEXT};
  font-size: 15px;
`;

const NameInput = styled.input`
  height: 48px;
  box-sizing: border-box;
  padding: 0 16px;
  border: 1px solid ${Color.DISABLED_GREY};
  border-radius: 10px;
  outline: none;
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 16px;

  &:focus {
    border-color: ${Color.KIO_ORANGE};
  }

  &::placeholder {
    color: ${Color.TEXT_HINT};
  }
`;

const ButtonRow = styled.div`
  gap: 12px;
  ${rowFlex()}
`;

interface DepositorNameModalProps {
  workspaceId: number;
  request: FestivalPassRequest;
  onClose: () => void;
}

function DepositorNameModal({ workspaceId, request, onClose }: DepositorNameModalProps) {
  const { reportDepositorName } = useFestivalPassRequest(workspaceId);
  const [name, setName] = useState(request.reportedDepositorName ?? '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    reportDepositorName(request.id, name.trim())
      .then(onClose)
      .catch((error) => {
        notifyActionFailure(error, '이름을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.');
        setIsSubmitting(false);
      });
  };

  return (
    <PassModal title="어떤 이름으로 보내셨습니까?" width={MODAL_WIDTH} onClose={onClose} showCloseButton={false}>
      <Form onSubmit={handleSubmit}>
        <Title>어떤 이름으로 보내셨습니까?</Title>
        <Description>송금할 때 쓴 보내는 사람 이름을 적어 주시면 다시 찾아보겠습니다.</Description>
        <NameInput
          aria-label="보내는 사람 이름"
          value={name}
          maxLength={NAME_MAX_LENGTH}
          placeholder="예: 김하늘"
          autoFocus
          onChange={(event) => setName(event.target.value)}
        />
        <ButtonRow>
          <PassButton variant="outline" width={104} height={44} font={15} onClick={onClose}>
            닫기
          </PassButton>
          <PassButton type="submit" width={380} height={44} font={15} disabled={!name.trim()} isLoading={isSubmitting}>
            다시 확인 요청하기
          </PassButton>
        </ButtonRow>
      </Form>
    </PassModal>
  );
}

export default DepositorNameModal;
