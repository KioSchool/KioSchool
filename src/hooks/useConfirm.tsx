import styled from '@emotion/styled';
import { useCallback, useState } from 'react';
import { RiCloseLargeLine } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { mobileMediaQuery } from '@styles/globalStyles';
import NewCommonButton from '@components/common/button/NewCommonButton';

const CONFIRM_MODAL_Z_INDEX = 1300;

const Container = styled.div`
  z-index: ${CONFIRM_MODAL_Z_INDEX};
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(2px);
  ${colFlex({ justify: 'center', align: 'center' })}
`;

const SubContainer = styled.div`
  width: 800px;
  height: 176px;
  color: ${Color.WHITE};
  position: relative;
  ${colFlex({ justify: 'space-between', align: 'center' })}

  ${mobileMediaQuery} {
    width: calc(100% - 40px);
    max-width: 340px;
    height: auto;
    gap: 20px;
  }
`;

const CloseButton = styled(RiCloseLargeLine)`
  position: absolute;
  top: -100px;
  right: 10px;
  width: 25px;
  height: 25px;
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
  }

  ${mobileMediaQuery} {
    top: -56px;
    right: 0;
  }
`;

const TextContainer = styled.div`
  gap: 14px;
  ${colFlex({ align: 'center' })}

  ${mobileMediaQuery} {
    gap: 8px;
    text-align: center;
  }
`;

const ButtonContainer = styled.div`
  gap: 12px;
  ${rowFlex({ justify: 'space-between' })}

  ${mobileMediaQuery} {
    width: 100%;

    & > button {
      flex: 1;
      height: 48px;
    }
  }
`;

const TitleLabel = styled.div`
  font-size: 40px;
  font-weight: 700;

  ${mobileMediaQuery} {
    font-size: 20px;
    line-height: 1.4;
  }
`;

const DescriptionLabel = styled.div`
  font-size: 20px;
  font-weight: 700;
  padding: 12px 0;
  text-align: center;
  white-space: pre-line;

  ${mobileMediaQuery} {
    padding: 0;
    font-size: 15px;
  }
`;

interface ConfirmProps {
  title: string;
  description: string;
  okText: string;
  cancelText?: string;
}

interface PendingConfirm {
  resolve: (value: boolean | null) => void;
  options: ConfirmProps;
}

function useConfirm(initialOptions: ConfirmProps) {
  const [promise, setPromise] = useState<PendingConfirm | null>(null);

  const confirm = (overrides?: Partial<ConfirmProps>) =>
    new Promise<boolean | null>((resolve) => {
      setPromise({ resolve, options: { ...initialOptions, ...overrides } });
    });

  const handleClose = () => {
    setPromise(null);
  };

  const handleOk = () => {
    promise?.resolve(true);
    handleClose();
  };

  const handleCancel = () => {
    promise?.resolve(false);
    handleClose();
  };

  const handleDismiss = () => {
    promise?.resolve(null);
    handleClose();
  };

  // 매 렌더 새 컴포넌트 타입이 되면 열린 모달이 리마운트돼 클릭이 유실된다 — promise가 바뀔 때만 재생성
  const ConfirmModal = useCallback(() => {
    if (promise === null) return null;
    const { title, description, okText, cancelText } = promise.options;

    return (
      <Container className={'confirm-container'}>
        <SubContainer className={'confirm-sub-container'}>
          <CloseButton onClick={handleDismiss} />
          <TextContainer className={'text-container'}>
            <TitleLabel>{title}</TitleLabel>
            <DescriptionLabel>{description}</DescriptionLabel>
          </TextContainer>
          <ButtonContainer className={'button-container'}>
            {cancelText && (
              <NewCommonButton size="sm" color="blue_gray" onClick={handleCancel}>
                {cancelText}
              </NewCommonButton>
            )}
            <NewCommonButton size="sm" color="kio_orange" onClick={handleOk}>
              {okText}
            </NewCommonButton>
          </ButtonContainer>
        </SubContainer>
      </Container>
    );
  }, [promise]);

  return { ConfirmModal, confirm };
}

export default useConfirm;
