import styled from '@emotion/styled';
import { match } from 'ts-pattern';
import { Color } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { getLogoBorder } from '@utils/payMethodStyles';

const getItemBackground = (selected: boolean) =>
  match(selected)
    .with(true, () => Color.WHITE)
    .otherwise(() => 'transparent');

const getItemShadow = (selected: boolean) =>
  match(selected)
    .with(true, () => '0 1px 3px rgba(37, 40, 43, 0.12)')
    .otherwise(() => 'none');

const getItemColor = (selected: boolean) =>
  match(selected)
    .with(true, () => Color.TEXT_STRONG)
    .otherwise(() => Color.TEXT_SUBTLE);

const getItemWeight = (selected: boolean) =>
  match(selected)
    .with(true, () => 700)
    .otherwise(() => 500);

const Segment = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: 4px;
  border-radius: 12px;
  background: ${Color.GREY_FAINT};
  gap: 4px;
  ${rowFlex({ justify: 'space-between', align: 'stretch' })};
`;

const SegmentItem = styled.button<{ selected: boolean }>`
  flex: 1;
  min-width: 0;
  height: 42px;
  margin: 0;
  padding: 0;
  border: none;
  border-radius: 9px;
  background: ${({ selected }) => getItemBackground(selected)};
  box-shadow: ${({ selected }) => getItemShadow(selected)};
  color: ${({ selected }) => getItemColor(selected)};
  font-size: 15px;
  font-weight: ${({ selected }) => getItemWeight(selected)};
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  gap: 6px;
  ${rowFlex({ justify: 'center', align: 'center' })};
`;

const Logo = styled.img<{ bordered: boolean }>`
  box-sizing: border-box;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  border: ${({ bordered }) => getLogoBorder(bordered)};
`;

export interface DonationSegmentOption<T extends string | number> {
  value: T;
  label: string;
  logo?: string | null;
  logoBordered?: boolean;
}

interface DonationSegmentProps<T extends string | number> {
  ariaLabel: string;
  options: readonly DonationSegmentOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
}

function DonationSegment<T extends string | number>({ ariaLabel, options, selected, onSelect }: DonationSegmentProps<T>) {
  return (
    <Segment role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => (
        <SegmentItem
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === selected}
          selected={option.value === selected}
          onClick={() => onSelect(option.value)}
        >
          {option.logo && <Logo src={option.logo} alt="" bordered={Boolean(option.logoBordered)} />}
          {option.label}
        </SegmentItem>
      ))}
    </Segment>
  );
}

export default DonationSegment;
