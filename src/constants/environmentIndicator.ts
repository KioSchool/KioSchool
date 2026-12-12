import { Color, ColorType } from '@resources/colors';

export interface EnvironmentIndicatorInfo {
  name: string;
  backgroundColor: ColorType;
  textColor: ColorType;
}

const PREVIEW_DEPLOY_BRANCH = 'preview';

const LOCAL_INDICATOR: EnvironmentIndicatorInfo = { name: 'LOCAL', backgroundColor: Color.TEXT_STRONG, textColor: Color.WHITE };
const DEV_INDICATOR: EnvironmentIndicatorInfo = { name: 'DEV', backgroundColor: Color.BLUE, textColor: Color.TEXT_STRONG };
const PREVIEW_INDICATOR: EnvironmentIndicatorInfo = { name: 'PREVIEW', backgroundColor: Color.GREEN, textColor: Color.TEXT_STRONG };

function getEnvironmentIndicator(): EnvironmentIndicatorInfo | null {
  if (import.meta.env.VITE_ENVIRONMENT === 'production') return null;
  if (import.meta.env.VITE_ENVIRONMENT === 'local') return LOCAL_INDICATOR;
  if (import.meta.env.VITE_DEPLOY_BRANCH === PREVIEW_DEPLOY_BRANCH) return PREVIEW_INDICATOR;

  return DEV_INDICATOR;
}

export const ENVIRONMENT_INDICATOR = getEnvironmentIndicator();
