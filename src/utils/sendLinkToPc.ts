import { toast } from 'react-toastify';
import { match } from 'ts-pattern';
import { GA_EVENT } from '@constants/analytics';
import { SEND_TO_PC_COPY } from '@constants/data/landingContent';
import { USER_ROUTES } from '@constants/routes';
import { trackEvent } from './analytics';
import { ShareLinkResult, shareOrCopyLink } from './shareLink';

const SEND_PC_LINK_LABEL = 'send_pc_link';

const notifyShareResult = (result: ShareLinkResult) =>
  match(result)
    .with('copied', () => toast.success(SEND_TO_PC_COPY.copied))
    .with('failed', () => toast.error(SEND_TO_PC_COPY.failed))
    .with('shared', 'cancelled', () => undefined)
    .exhaustive();

/** 가입·주점 관리는 PC 전용 화면이라, 폰에서는 랜딩 링크를 공유 창이나 복사로 PC에 넘기게 한다 */
export async function sendLandingLinkToPc(location: string) {
  const result = await shareOrCopyLink({ title: '키오스쿨', text: SEND_TO_PC_COPY.shareText, url: `${window.location.origin}${USER_ROUTES.HOME}` });
  notifyShareResult(result);
  trackEvent(GA_EVENT.CTA_CLICK, { location, label: SEND_PC_LINK_LABEL, method: result });
}
