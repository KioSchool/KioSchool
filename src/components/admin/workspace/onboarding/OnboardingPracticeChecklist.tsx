import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { RiCheckLine } from '@remixicon/react';
import { match } from 'ts-pattern';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { PracticeStepCopy } from './onboardingData';

const List = styled.ol`
  width: 100%;
  margin: 4px 0 0;
  padding: 14px 16px;
  list-style: none;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 12px;
  background: ${Color.WHITE};
  box-sizing: border-box;
  gap: 10px;
  ${colFlex({ align: 'stretch' })}
`;

const Row = styled.li`
  gap: 10px;
  ${rowFlex({ align: 'center' })}
`;

const StepMark = styled.span<{ done: boolean }>`
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  border-radius: 999px;
  background: ${Color.KIO_ORANGE_FAINT};
  color: ${Color.KIO_ORANGE};
  font-size: 12px;
  font-weight: 700;
  ${({ done }) =>
    done &&
    css`
      background: ${Color.GREEN_FAINT};
      color: ${Color.GREEN};
    `}
  ${rowFlex({ justify: 'center', align: 'center' })}
`;

const Title = styled.span`
  color: ${Color.TEXT_STRONG};
  font-size: 14px;
  font-weight: 700;
`;

const Where = styled.span`
  margin-left: auto;
  color: ${Color.TEXT_SUBTLE};
  font-size: 12px;
`;

interface OnboardingPracticeChecklistProps {
  steps: PracticeStepCopy[];
  doneCount: number;
}

function OnboardingPracticeChecklist({ steps, doneCount }: OnboardingPracticeChecklistProps) {
  return (
    <List>
      {steps.map((step, index) => {
        const done = index < doneCount;

        return (
          <Row key={step.title}>
            <StepMark done={done}>
              {match(done)
                .with(true, () => <RiCheckLine size={14} />)
                .otherwise(() => index + 1)}
            </StepMark>
            <Title>{step.title}</Title>
            <Where>{step.where}</Where>
          </Row>
        );
      })}
    </List>
  );
}

export default OnboardingPracticeChecklist;
