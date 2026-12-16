import styled from '@emotion/styled';
import { RiCheckboxBlankCircleLine, RiCheckboxCircleFill } from '@remixicon/react';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Card = styled.button<{ selected: boolean }>`
  box-sizing: border-box;
  flex: 1;
  min-width: 0;
  padding: 20px 22px;
  gap: 10px;
  border-radius: 14px;
  border: ${({ selected }) => (selected ? `2px solid ${Color.KIO_ORANGE}` : `1px solid ${Color.BORDER_GREY}`)};
  background: ${({ selected }) => (selected ? Color.KIO_ORANGE_FAINT : Color.WHITE)};
  font: inherit;
  text-align: left;
  cursor: pointer;
  ${colFlex({ align: 'stretch' })}
`;

const Head = styled.div`
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const Kind = styled.span<{ selected: boolean }>`
  padding: 3px 10px;
  border-radius: 12px;
  background: ${({ selected }) => (selected ? Color.KIO_ORANGE : Color.GREY_FAINT)};
  color: ${({ selected }) => (selected ? Color.WHITE : Color.TEXT_SUBTLE)};
  font-size: 12px;
  font-weight: 700;
`;

const Title = styled.span`
  flex: 1;
  color: ${Color.TEXT_STRONG};
  font-size: 17px;
  font-weight: 700;
`;

const CurrentLabel = styled.span`
  padding: 3px 8px;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  background: ${Color.WHITE};
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
`;

const Description = styled.span`
  color: ${Color.TEXT_SUBTLE};
  font-size: 14px;
  line-height: 1.55;
`;

interface PaymentModeOptionCardProps {
  kind: string;
  title: string;
  description: string;
  selected: boolean;
  isCurrent: boolean;
  onSelect: () => void;
}

function PaymentModeOptionCard({ kind, title, description, selected, isCurrent, onSelect }: PaymentModeOptionCardProps) {
  return (
    <Card type="button" role="radio" aria-checked={selected} selected={selected} onClick={onSelect}>
      <Head>
        <Kind selected={selected}>{kind}</Kind>
        <Title>{title}</Title>
        {isCurrent && <CurrentLabel>지금 쓰는 방식</CurrentLabel>}
        {selected && <RiCheckboxCircleFill size={22} color={Color.KIO_ORANGE} />}
        {!selected && <RiCheckboxBlankCircleLine size={22} color={Color.DISABLED_GREY} />}
      </Head>
      <Description>{description}</Description>
    </Card>
  );
}

export default PaymentModeOptionCard;
