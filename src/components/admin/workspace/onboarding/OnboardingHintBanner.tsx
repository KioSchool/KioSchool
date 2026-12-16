import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { OnboardingColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const Banner = styled.div<{ width: string }>`
  width: ${({ width }) => width};
  padding: 14px 18px;
  margin-bottom: 12px;
  border: 1px solid ${OnboardingColor.STEP_ACTIVE_BORDER};
  background: ${OnboardingColor.STEP_PENDING_BG};
  border-radius: 10px;
  gap: 16px;
  box-sizing: border-box;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const TextColumn = styled.div`
  flex: 1;
  min-width: 0;
  gap: 4px;
  ${colFlex({ align: 'flex-start' })}
`;

const ActionSlot = styled.div`
  flex-shrink: 0;
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const Title = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${OnboardingColor.TITLE_TEXT};
`;

const Description = styled.span`
  font-size: 13px;
  color: ${OnboardingColor.BODY_TEXT};
  word-break: keep-all;
  text-wrap: balance;
`;

interface OnboardingHintBannerProps {
  title: string;
  description: string;
  width?: string;
  action?: ReactNode;
}

function OnboardingHintBanner({ title, description, width = '100%', action }: OnboardingHintBannerProps) {
  return (
    <Banner width={width}>
      <TextColumn>
        <Title>{title}</Title>
        <Description>{description}</Description>
      </TextColumn>
      {action && <ActionSlot>{action}</ActionSlot>}
    </Banner>
  );
}

export default OnboardingHintBanner;
