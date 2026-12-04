import { useId } from 'react';
import styled from '@emotion/styled';
import { DEMO_BRIDGE } from '@constants/data/demo/demoMobileScenes';
import { LandingColor } from '@resources/colors';
import { demoMobilePrimaryButtonStyle } from '@styles/demoMobileStyles';
import { colFlex, rowFlex } from '@styles/flexStyles';
import DemoMobileHeadline from './DemoMobileHeadline';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1050;
  background: rgba(25, 31, 40, 0.45);
  ${colFlex({ justify: 'flex-end' })}
`;

const Sheet = styled.div`
  padding: 24px 20px 20px;
  gap: 20px;
  border-radius: 20px 20px 0 0;
  background: #ffffff;
  ${colFlex()}
`;

const Badge = styled.span`
  align-self: flex-start;
  height: 26px;
  padding: 0 10px;
  border-radius: 13px;
  background: ${LandingColor.TINT};
  font-size: 13px;
  font-weight: 700;
  color: ${LandingColor.ACCENT_TEXT};
  ${rowFlex({ align: 'center' })}
`;

const Rows = styled.ul`
  margin: 0;
  padding: 14px 16px;
  gap: 10px;
  border-radius: 12px;
  background: ${LandingColor.SURFACE};
  list-style: none;
  ${colFlex()}
`;

const Row = styled.li`
  gap: 10px;
  font-size: 14px;
  ${rowFlex({ align: 'center' })}
`;

const RowDot = styled.span`
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 3px;
  background: ${LandingColor.ACCENT};
`;

const RowName = styled.strong`
  flex: none;
  font-weight: 700;
  color: ${LandingColor.TEXT};
`;

const RowDescription = styled.span`
  color: ${LandingColor.SUB_TEXT};
`;

const ContinueButton = styled.button`
  ${demoMobilePrimaryButtonStyle}
  width: 100%;
`;

interface DemoMobileBridgeSheetProps {
  onContinue: () => void;
}

function DemoMobileBridgeSheet({ onContinue }: DemoMobileBridgeSheetProps) {
  const titleId = useId();

  return (
    <Overlay>
      <Sheet role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <Badge>{DEMO_BRIDGE.badge}</Badge>
        <DemoMobileHeadline titleId={titleId} titleLines={[DEMO_BRIDGE.title]} description={DEMO_BRIDGE.description} titleSize={22} />
        <Rows>
          {DEMO_BRIDGE.rows.map((row) => (
            <Row key={row.name}>
              <RowDot aria-hidden="true" />
              <RowName>{row.name}</RowName>
              <RowDescription>{row.description}</RowDescription>
            </Row>
          ))}
        </Rows>
        <ContinueButton type="button" onClick={onContinue}>
          {DEMO_BRIDGE.button}
        </ContinueButton>
      </Sheet>
    </Overlay>
  );
}

export default DemoMobileBridgeSheet;
