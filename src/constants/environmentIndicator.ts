import { Color, ColorType } from '@resources/colors';

export interface EnvironmentIndicatorInfo {
  name: string;
  label: string;
  backgroundColor: ColorType;
  textColor: ColorType;
}

const PREVIEW_DEPLOY_BRANCH = 'preview';
const PR_NUMBER_PATTERN = /^\d+$/;

const LOCAL_INDICATOR: EnvironmentIndicatorInfo = { name: 'LOCAL', label: 'LOCAL', backgroundColor: Color.TEXT_STRONG, textColor: Color.WHITE };
const DEV_INDICATOR: EnvironmentIndicatorInfo = { name: 'DEV', label: 'DEV', backgroundColor: Color.BLUE, textColor: Color.TEXT_STRONG };
const PREVIEW_INDICATOR: EnvironmentIndicatorInfo = { name: 'PREVIEW', label: 'PREVIEW', backgroundColor: Color.GREEN, textColor: Color.TEXT_STRONG };

function getPreviewIndicator(): EnvironmentIndicatorInfo {
  const prNumbers = (import.meta.env.VITE_PREVIEW_PRS ?? '').split(/\s+/).filter((value) => PR_NUMBER_PATTERN.test(value));
  const label = [PREVIEW_INDICATOR.name, ...prNumbers.map((prNumber) => `#${prNumber}`)].join(' ');

  return { ...PREVIEW_INDICATOR, label };
}

function getEnvironmentIndicator(): EnvironmentIndicatorInfo | null {
  if (import.meta.env.VITE_ENVIRONMENT === 'production') return null;
  if (import.meta.env.VITE_ENVIRONMENT === 'local') return LOCAL_INDICATOR;
  if (import.meta.env.VITE_DEPLOY_BRANCH === PREVIEW_DEPLOY_BRANCH) return getPreviewIndicator();

  return DEV_INDICATOR;
}

export const ENVIRONMENT_INDICATOR = getEnvironmentIndicator();
