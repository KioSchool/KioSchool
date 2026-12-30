import styled from '@emotion/styled';
import { RiAddLine, RiSubtractLine } from '@remixicon/react';
import { SETTLEMENT_LIMIT } from '@constants/festivalPass';
import { Color, FestivalPassColor } from '@resources/colors';
import { rowFlex } from '@styles/flexStyles';
import { NON_DIGIT_REGEX } from '@utils/formatNumber';

const Container = styled.div`
  width: 150px;
  height: 40px;
  box-sizing: border-box;
  border: 1px solid #d1d6db;
  border-radius: 10px;
  background: ${Color.WHITE};
  font-size: 15px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const StepButton = styled.button`
  width: 40px;
  height: 100%;
  border: none;
  background: none;
  color: ${FestivalPassColor.CAPTION};
  cursor: pointer;
  ${rowFlex({ justify: 'center', align: 'center' })}

  &:disabled {
    color: ${Color.HEAVY_GREY};
    cursor: default;
  }
`;

const Input = styled.input`
  width: 36px;
  padding: 0;
  border: none;
  outline-color: ${Color.KIO_ORANGE};
  background: none;
  color: ${FestivalPassColor.TEXT};
  font-family: inherit;
  font-size: 15px;
  text-align: right;
`;

interface MemberStepperProps {
  value: number;
  isDisabled: boolean;
  onChange: (value: number) => void;
}

function MemberStepper({ value, isDisabled, onChange }: MemberStepperProps) {
  const changeTo = (nextValue: number) => onChange(Math.min(SETTLEMENT_LIMIT.MEMBER_COUNT, Math.max(0, nextValue)));

  return (
    <Container>
      <StepButton type="button" aria-label="나눌 사람 줄이기" disabled={isDisabled || value === 0} onClick={() => changeTo(value - 1)}>
        <RiSubtractLine size={18} />
      </StepButton>
      <span>
        <Input
          aria-label="나눌 사람"
          inputMode="numeric"
          value={value}
          disabled={isDisabled}
          onChange={(event) => changeTo(Number(event.target.value.replace(NON_DIGIT_REGEX, '')))}
        />
        명
      </span>
      <StepButton type="button" aria-label="나눌 사람 늘리기" disabled={isDisabled} onClick={() => changeTo(value + 1)}>
        <RiAddLine size={18} />
      </StepButton>
    </Container>
  );
}

export default MemberStepper;
