import styled from '@emotion/styled';
import { Helmet } from 'react-helmet-async';
import { ENVIRONMENT_INDICATOR } from '@constants/environmentIndicator';
import useEnvironmentFavicon from '@hooks/common/useEnvironmentFavicon';
import useEnvironmentIndicatorHidden from '@hooks/common/useEnvironmentIndicatorHidden';
import type { ColorType } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';

const DEFAULT_TITLE = '키오스쿨';
const HIDE_BUTTON_TITLE = '누르면 이 탭에서 숨겨요';
// 모달(5002)·토스트(9999)보다 위, 앱 스플래시(2147483647)보다 아래
const INDICATOR_Z_INDEX = 10000;

const Container = styled.div`
  display: contents;
`;

const Bar = styled.div<{ lineColor: ColorType }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${INDICATOR_Z_INDEX};
  border-top: 3px solid ${({ lineColor }) => lineColor};
  pointer-events: none;
  ${colFlex({ align: 'center' })}
`;

const HideButton = styled.button<{ backgroundColor: ColorType; textColor: ColorType }>`
  padding: 1px 8px 2px;
  border: none;
  border-radius: 0 0 6px 6px;
  background: ${({ backgroundColor }) => backgroundColor};
  color: ${({ textColor }) => textColor};
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  line-height: 14px;
  letter-spacing: 0.04em;
  white-space: nowrap;
  cursor: pointer;
  pointer-events: auto;
`;

function EnvironmentIndicator() {
  useEnvironmentFavicon(ENVIRONMENT_INDICATOR?.backgroundColor ?? null);
  const { isHidden, hide } = useEnvironmentIndicatorHidden();

  if (!ENVIRONMENT_INDICATOR) return null;

  const { name, backgroundColor, textColor } = ENVIRONMENT_INDICATOR;
  const titlePrefix = `[${name}]`;

  return (
    <Container>
      <Helmet titleTemplate={`${titlePrefix} %s`} defaultTitle={`${titlePrefix} ${DEFAULT_TITLE}`} />
      {!isHidden && (
        <Bar lineColor={backgroundColor}>
          <HideButton type="button" title={HIDE_BUTTON_TITLE} backgroundColor={backgroundColor} textColor={textColor} onClick={hide}>
            {name}
          </HideButton>
        </Bar>
      )}
    </Container>
  );
}

export default EnvironmentIndicator;
