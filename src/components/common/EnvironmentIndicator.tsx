import styled from '@emotion/styled';
import { Helmet } from 'react-helmet-async';
import { ENVIRONMENT_INDICATOR } from '@constants/environmentIndicator';
import useEnvironmentFavicon from '@hooks/common/useEnvironmentFavicon';
import type { ColorType } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const DEFAULT_TITLE = '키오스쿨';
// 모달(5002)·토스트(9999)보다 위, 앱 스플래시(2147483647)보다 아래
const INDICATOR_Z_INDEX = 10000;

const Container = styled.div<{ lineColor: ColorType }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${INDICATOR_Z_INDEX};
  border-top: 3px solid ${({ lineColor }) => lineColor};
  pointer-events: none;
  ${colFlex({ align: 'center' })}
`;

const Label = styled.div<{ backgroundColor: ColorType; textColor: ColorType }>`
  padding: 1px 8px 2px;
  border-radius: 0 0 6px 6px;
  background: ${({ backgroundColor }) => backgroundColor};
  color: ${({ textColor }) => textColor};
  font-size: 11px;
  font-weight: 700;
  line-height: 14px;
  letter-spacing: 0.04em;
  white-space: nowrap;
`;

function EnvironmentIndicator() {
  useEnvironmentFavicon(ENVIRONMENT_INDICATOR?.backgroundColor ?? null);

  if (!ENVIRONMENT_INDICATOR) return null;

  const { name, label, backgroundColor, textColor } = ENVIRONMENT_INDICATOR;
  const titlePrefix = `[${name}]`;

  return (
    <Container lineColor={backgroundColor}>
      <Helmet titleTemplate={`${titlePrefix} %s`} defaultTitle={`${titlePrefix} ${DEFAULT_TITLE}`} />
      <Label backgroundColor={backgroundColor} textColor={textColor}>
        {label}
      </Label>
    </Container>
  );
}

export default EnvironmentIndicator;
