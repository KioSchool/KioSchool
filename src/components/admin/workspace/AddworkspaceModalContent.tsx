import { useState } from 'react';
import styled from '@emotion/styled';
import { RiCloseLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import useAdminUser from '@hooks/admin/useAdminUser';
import NewCommonButton from '@components/common/button/NewCommonButton';

const ModalContentContainer = styled.form`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: ${Color.WHITE};
  border-radius: 16px;
  box-sizing: border-box;
  padding: 56px 32px 40px;
  z-index: 1010;
  width: 480px;
  max-width: calc(100vw - 32px);
  gap: 36px;
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const CloseButton = styled(RiCloseLine)`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 28px;
  height: 28px;
  cursor: pointer;
  color: #b2b2b2;
  transition: color 0.2s ease;

  &:hover {
    color: ${Color.TEXT_DEFAULT};
  }
`;

const Title = styled.div`
  font-size: 24px;
  font-weight: 700;
  line-height: 1.25;
  color: ${Color.TEXT_DEFAULT};
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const UnderlineInput = styled.input`
  box-sizing: border-box;
  width: 100%;
  border: none;
  border-bottom: 1px solid ${Color.BORDER_GREY};
  padding: 10px 4px;
  font-size: 18px;
  font-weight: 500;
  color: ${Color.TEXT_DEFAULT};
  background: transparent;
  outline: none;
  text-align: center;
  transition: border-bottom-color 0.2s ease;

  &::placeholder {
    color: ${Color.DISABLED_GREY};
  }

  &:focus {
    border-bottom-color: ${Color.TEXT_DEFAULT};
  }
`;

const MAX_WORKSPACE_NAME_LENGTH = 30;

interface AddWorkspaceModalContentProps {
  closeModal: () => void;
}

function AddWorkspaceModalContent({ closeModal }: AddWorkspaceModalContentProps) {
  const { createWorkspaces } = useAdminUser();
  const [workspaceName, setWorkspaceName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const isButtonDisabled = workspaceName.length === 0;

  const createHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!workspaceName) return;

    setIsCreating(true);
    const isCreated = await createWorkspaces(workspaceName, '');
    setIsCreating(false);
    if (isCreated) closeModal();
  };

  return (
    <ModalContentContainer>
      <CloseButton onClick={closeModal} />
      <Title>주점명을 입력해주세요.</Title>
      <UnderlineInput
        value={workspaceName}
        onChange={(e) => setWorkspaceName(e.target.value)}
        placeholder={`주점 이름 입력 (최대 ${MAX_WORKSPACE_NAME_LENGTH}자)`}
        maxLength={MAX_WORKSPACE_NAME_LENGTH}
        autoFocus
      />
      <NewCommonButton size="sm" onClick={createHandler} isLoading={isCreating} disabled={isButtonDisabled}>
        생성하기
      </NewCommonButton>
    </ModalContentContainer>
  );
}

export default AddWorkspaceModalContent;
