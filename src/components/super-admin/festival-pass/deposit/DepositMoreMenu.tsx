import { useRef, useState } from 'react';
import styled from '@emotion/styled';
import { RiMoreFill } from '@remixicon/react';
import useClickOutside from '@hooks/common/useClickOutside';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';

const Container = styled.div`
  position: relative;
`;

const MoreButton = styled.button`
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 8px;
  background: none;
  color: ${Color.TEXT_SUBTLE};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:hover {
    background: ${Color.LIGHT_GREY};
  }
`;

const Menu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  z-index: 10;
  min-width: 112px;
  padding: 6px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 10px;
  background: ${Color.WHITE};
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
`;

const MenuItem = styled.button`
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 6px;
  background: none;
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: ${Color.LIGHT_GREY};
  }
`;

interface DepositMoreMenuProps {
  onRefund: () => void;
}

function DepositMoreMenu({ onRefund }: DepositMoreMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useClickOutside(containerRef, () => setIsOpen(false));

  const handleRefund = () => {
    setIsOpen(false);
    onRefund();
  };

  return (
    <Container ref={containerRef}>
      <MoreButton type="button" aria-label="더 보기" aria-expanded={isOpen} onClick={() => setIsOpen((prev) => !prev)}>
        <RiMoreFill size={20} />
      </MoreButton>
      {isOpen && (
        <Menu>
          <MenuItem type="button" onClick={handleRefund}>
            환불
          </MenuItem>
        </Menu>
      )}
    </Container>
  );
}

export default DepositMoreMenu;
