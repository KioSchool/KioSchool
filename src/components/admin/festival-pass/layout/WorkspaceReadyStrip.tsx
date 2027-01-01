import { useState } from 'react';
import styled from '@emotion/styled';
import { RiCheckLine, RiCircleLine } from '@remixicon/react';
import { useAtomValue } from 'jotai';
import { useNavigate } from 'react-router-dom';
import PassButton from '@components/admin/festival-pass/common/PassButton';
import { getAdminProductsPath } from '@constants/routes';
import { adminProductsAtom } from '@jotai/admin/atoms';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import FestivalDatePopover from './FestivalDatePopover';

const Container = styled.section`
  position: relative;
  width: 100%;
  box-sizing: border-box;
  padding: 14px 20px 14px 24px;
  gap: 24px;
  border: 1px solid ${FestivalPassColor.LINE};
  border-radius: 14px;
  background: ${Color.WHITE};
  color: ${FestivalPassColor.TEXT};
  font-size: 15px;
  ${rowFlex({ align: 'center' })}
`;

const Item = styled.span<{ isDone: boolean }>`
  gap: 6px;
  color: ${({ isDone }) => (isDone ? FestivalPassColor.CAPTION : Color.TEXT_HINT)};
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const DoneIcon = styled(RiCheckLine)`
  color: ${FestivalPassColor.GOOD};
`;

const NextStep = styled.span`
  margin-left: auto;
  font-size: 14px;
`;

interface WorkspaceReadyStripProps {
  workspaceId: number;
  tableCount: number;
  hasFestival: boolean;
  today: string;
  onDatesSaved: () => void;
}

/** 메뉴나 축제 날짜가 없으면 먼저 채우게 한다. 다 채우면 보이지 않는다 */
function WorkspaceReadyStrip({ workspaceId, tableCount, hasFestival, today, onDatesSaved }: WorkspaceReadyStripProps) {
  const navigate = useNavigate();
  const menuCount = useAtomValue(adminProductsAtom).length;
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const hasMenus = menuCount > 0;
  if (hasMenus && hasFestival) return null;

  const items = [
    { label: hasMenus ? `메뉴 ${menuCount}개` : '메뉴', isDone: hasMenus },
    { label: `테이블 ${tableCount}개`, isDone: tableCount > 0 },
    { label: '축제 날짜', isDone: hasFestival },
  ];

  return (
    <Container>
      <strong>주점 준비</strong>
      {items.map(({ label, isDone }) => (
        <Item key={label} isDone={isDone}>
          {isDone ? <DoneIcon size={18} aria-label="완료" /> : <RiCircleLine size={16} aria-label="아직 안 함" />}
          {label}
        </Item>
      ))}
      <NextStep>{hasMenus ? '축제 날짜를 입력해 주세요' : '메뉴를 등록해 주세요'}</NextStep>
      {hasMenus ? (
        <PassButton width={132} height={32} font={13} aria-expanded={isPopoverOpen} onClick={() => setIsPopoverOpen(true)}>
          날짜 입력하기
        </PassButton>
      ) : (
        <PassButton width={132} height={32} font={13} onClick={() => navigate(getAdminProductsPath(workspaceId))}>
          메뉴 등록하기
        </PassButton>
      )}
      {isPopoverOpen && (
        <FestivalDatePopover
          workspaceId={workspaceId}
          today={today}
          onClose={() => setIsPopoverOpen(false)}
          onSaved={() => {
            setIsPopoverOpen(false);
            onDatesSaved();
          }}
        />
      )}
    </Container>
  );
}

export default WorkspaceReadyStrip;
