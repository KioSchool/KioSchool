import styled from '@emotion/styled';
import { INFO_CASES } from '@constants/data/infoContent';
import SectionHeading from '@components/user/landing/SectionHeading';
import { mobileMediaQuery } from '@styles/globalStyles';
import { LandingInner, LandingSection } from '@styles/landingStyles';
import CaseCard from './CaseCard';

const Cards = styled.div`
  margin-top: 64px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  ${mobileMediaQuery} {
    margin-top: 40px;
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

function InfoCaseStudiesSection() {
  return (
    <LandingSection tone="grey">
      <LandingInner>
        <SectionHeading eyebrow="사례" titleLines={['먼저 써 본 주점들의 이야기']} />
        <Cards>
          {INFO_CASES.map((caseStudy, index) => (
            <CaseCard
              key={caseStudy.organization}
              order={index}
              organization={caseStudy.organization}
              event={caseStudy.event}
              title={caseStudy.title}
              quote={caseStudy.quote}
              metrics={caseStudy.metrics}
            />
          ))}
        </Cards>
      </LandingInner>
    </LandingSection>
  );
}

export default InfoCaseStudiesSection;
