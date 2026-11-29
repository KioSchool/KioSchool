import styled from '@emotion/styled';
import { RiRestartLine, RiSendPlaneLine, RiShareLine } from '@remixicon/react';
import { useSetAtom } from 'jotai';
import { toast } from 'react-toastify';
import { match } from 'ts-pattern';
import { DEMO_ACTION, DEMO_ENTRY, GA_EVENT } from '@constants/analytics';
import { DEMO_MOBILE_END } from '@constants/data/demo/demoMobileScenes';
import { DEMO_FINISHED_STEP, DEMO_STEP } from '@constants/data/demo/demoSteps';
import { INFO_CASES, INFO_PREPARATIONS } from '@constants/data/infoContent';
import { LANDING_STATS } from '@constants/data/landingContent';
import { demoStateAtom } from '@jotai/user/demoAtoms';
import { LandingColor } from '@resources/colors';
import kioLogo from '@resources/image/kioLogo.png';
import { demoMobileOutlineButtonStyle, demoMobilePrimaryButtonStyle } from '@styles/demoMobileStyles';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { getDemoEntryPath, USER_ROUTES } from '@constants/routes';
import { trackEvent } from '@utils/analytics';
import { trackDemoAction } from '@utils/demo/demoAnalytics';
import { shareOrCopyLink, ShareLinkResult } from '@utils/shareLink';
import DemoMobileHeadline from './DemoMobileHeadline';

const Container = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: #ffffff;
  ${colFlex()}
`;

const Top = styled.div`
  flex: none;
  height: 56px;
  padding: 0 8px 0 20px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Logo = styled.img`
  height: 20px;
`;

const RestartButton = styled.button`
  height: 44px;
  padding: 0 12px;
  gap: 4px;
  border: 0;
  background: none;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: ${LandingColor.SUB_TEXT};
  cursor: pointer;
  ${rowFlex({ align: 'center' })}
`;

const Body = styled.div`
  flex: 1;
  min-height: 0;
  padding: 8px 20px 20px;
  gap: 20px;
  overflow-y: auto;
  ${colFlex()}
`;

const Stats = styled.dl`
  flex: none;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(${DEMO_MOBILE_END.statCount}, 1fr);
  gap: 8px;
`;

const Stat = styled.div`
  gap: 4px;
  ${colFlex()}
`;

const StatValue = styled.dd`
  order: -1;
  margin: 0;
  font-size: clamp(18px, 5.6vw, 22px);
  white-space: nowrap;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${LandingColor.TEXT};
`;

const StatUnit = styled.span`
  font-size: clamp(13px, 3.8vw, 15px);
  color: ${LandingColor.ACCENT_TEXT};
`;

const StatLabel = styled.dt`
  font-size: 13px;
  color: ${LandingColor.CAPTION};
`;

const Section = styled.section`
  flex: none;
  gap: 10px;
  ${colFlex()}
`;

const SectionTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: ${LandingColor.TEXT};
`;

const Preparations = styled.ul`
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  list-style: none;
`;

const Preparation = styled.li`
  padding: 12px 14px;
  gap: 2px;
  border-radius: 12px;
  background: ${LandingColor.SURFACE};
  ${colFlex()}
`;

const PreparationTitle = styled.strong`
  font-size: 15px;
  font-weight: 700;
  color: ${LandingColor.TEXT};
`;

const PreparationDescription = styled.span`
  font-size: 13px;
  color: ${LandingColor.SUB_TEXT};
`;

const Quote = styled.figure`
  flex: none;
  margin: 0;
  padding: 16px 18px;
  gap: 10px;
  border-radius: 16px;
  background: ${LandingColor.TINT};
  word-break: keep-all;
  ${colFlex()}
`;

const QuoteText = styled.blockquote`
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: ${LandingColor.TEXT};
`;

const QuoteSource = styled.figcaption`
  font-size: 13px;
  font-weight: 700;
  color: ${LandingColor.SUB_TEXT};
`;

const Closing = styled.div`
  flex: none;
  margin-top: auto;
  gap: 10px;
  ${colFlex()}
`;

const PcNote = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: ${LandingColor.SUB_TEXT};
  word-break: keep-all;
`;

const PcNoteTitle = styled.strong`
  font-weight: 700;
  color: ${LandingColor.TEXT};
`;

const SendButton = styled.button`
  ${demoMobilePrimaryButtonStyle}
  width: 100%;
`;

const ShareButton = styled.button`
  ${demoMobileOutlineButtonStyle}
  width: 100%;
`;

const END_CTA_LOCATION = 'demo_end';

interface ShareCopy {
  shareText: string;
  copied: string;
}

const notifyShareResult = (result: ShareLinkResult, copy: ShareCopy) =>
  match(result)
    .with('copied', () => toast.success(copy.copied))
    .with('failed', () => toast.error(DEMO_MOBILE_END.shareFailed))
    .with('shared', 'cancelled', () => undefined)
    .exhaustive();

function DemoMobileEnd() {
  const dispatch = useSetAtom(demoStateAtom);
  const caseStudy = INFO_CASES[DEMO_MOBILE_END.caseIndex];
  const stats = LANDING_STATS.slice(0, DEMO_MOBILE_END.statCount);

  const sendLink = async (path: string, copy: ShareCopy, label: string) => {
    const result = await shareOrCopyLink({ title: '키오스쿨', text: copy.shareText, url: `${window.location.origin}${path}` });
    notifyShareResult(result, copy);
    trackEvent(GA_EVENT.CTA_CLICK, { location: END_CTA_LOCATION, label, method: result });
  };

  const handleRestart = () => {
    trackDemoAction(DEMO_ACTION.RESTART, DEMO_FINISHED_STEP);
    dispatch({ type: 'RESTART', now: Date.now(), step: DEMO_STEP.START });
  };

  return (
    <Container>
      <Top>
        <Logo src={kioLogo} alt="키오스쿨" />
        <RestartButton type="button" onClick={handleRestart}>
          <RiRestartLine size={16} />
          {DEMO_MOBILE_END.restart}
        </RestartButton>
      </Top>
      <Body>
        <DemoMobileHeadline eyebrow={DEMO_MOBILE_END.eyebrow} titleLines={DEMO_MOBILE_END.titleLines} description={DEMO_MOBILE_END.description} />
        <Stats>
          {stats.map((stat) => (
            <Stat key={stat.label}>
              <StatLabel>{stat.label}</StatLabel>
              <StatValue>
                {stat.value.toLocaleString()}
                <StatUnit>{stat.unit}</StatUnit>
              </StatValue>
            </Stat>
          ))}
        </Stats>
        <Section>
          <SectionTitle>{DEMO_MOBILE_END.preparationTitle}</SectionTitle>
          <Preparations>
            {INFO_PREPARATIONS.map((preparation) => (
              <Preparation key={preparation.kind}>
                <PreparationTitle>{preparation.title}</PreparationTitle>
                <PreparationDescription>{preparation.shortDescription}</PreparationDescription>
              </Preparation>
            ))}
          </Preparations>
        </Section>
        <Quote>
          <QuoteText>“{caseStudy.quote}”</QuoteText>
          <QuoteSource>
            {caseStudy.organization} · {caseStudy.event}
          </QuoteSource>
        </Quote>
        <Closing>
          <PcNote>
            <PcNoteTitle>{DEMO_MOBILE_END.pcTitle}.</PcNoteTitle> {DEMO_MOBILE_END.pcDescription}
          </PcNote>
          <SendButton type="button" onClick={() => sendLink(USER_ROUTES.REGISTER, DEMO_MOBILE_END.sendToPc, 'send_pc_link')}>
            <RiSendPlaneLine size={18} />
            {DEMO_MOBILE_END.sendToPc.button}
          </SendButton>
          <ShareButton type="button" onClick={() => sendLink(getDemoEntryPath(DEMO_ENTRY.SHARE), DEMO_MOBILE_END.shareDemo, 'share_demo')}>
            <RiShareLine size={18} />
            {DEMO_MOBILE_END.shareDemo.button}
          </ShareButton>
        </Closing>
      </Body>
    </Container>
  );
}

export default DemoMobileEnd;
