import styled from '@emotion/styled';
import { CustomerDonationClickStats, DonationClickBucket } from '@@types/donationClick';
import RatioBarList from '@components/super-admin/dashboard/RatioBarList';
import SectionTitle from '@components/super-admin/dashboard/SectionTitle';
import { Color } from '@resources/colors';
import { colFlex } from '@styles/flexStyles';
import { formatNumber } from '@utils/formatNumber';
import { DONATION_CLICK_AXIS_LABEL, DonationClickAxis, resolveDonationClickBucketLabel } from '@utils/donationClickStats';

const NULL_KEY = 'null';

const Section = styled.div``;

const AxisList = styled.div`
  gap: 16px;
  ${colFlex()}
`;

const Axis = styled.div`
  gap: 8px;
  min-width: 0;
  ${colFlex()}
`;

const AxisTitle = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${Color.BLACK};
`;

interface DonationClickBreakdownSectionProps {
  stats: CustomerDonationClickStats;
}

function toDepositDetail(depositedClicks: number | undefined) {
  if (depositedClicks === undefined) return undefined;
  return `입금 ${formatNumber(depositedClicks)}`;
}

function toItems(axis: DonationClickAxis, buckets: DonationClickBucket[]) {
  return buckets.map((bucket) => ({
    key: bucket.key ?? NULL_KEY,
    label: resolveDonationClickBucketLabel(axis, bucket.key),
    count: bucket.clicks,
    ratio: bucket.ratio,
    detail: toDepositDetail(bucket.depositedClicks),
  }));
}

// 안내 문구는 가운데 창에서만 기록했다. 아래 창 클릭은 빼고 비율을 다시 낸다.
function toRecordedNoteBuckets(buckets: DonationClickBucket[]) {
  const recorded = buckets.filter((bucket) => bucket.key !== null);
  const total = recorded.reduce((sum, bucket) => sum + bucket.clicks, 0);
  return recorded.map((bucket) => ({ ...bucket, ratio: bucket.clicks / total }));
}

function DonationClickBreakdownSection({ stats }: DonationClickBreakdownSectionProps) {
  const noteBuckets = toRecordedNoteBuckets(stats.byNoteIndex);
  const axes: { axis: DonationClickAxis; buckets: DonationClickBucket[] }[] = [
    { axis: 'amount', buckets: stats.byAmount },
    { axis: 'method', buckets: stats.byMethod },
  ];
  if (stats.byVariant) axes.push({ axis: 'variant', buckets: stats.byVariant });
  if (noteBuckets.length > 0) axes.push({ axis: 'noteIndex', buckets: noteBuckets });

  return (
    <Section>
      <SectionTitle>클릭 분포</SectionTitle>
      <AxisList>
        {axes.map(({ axis, buckets }) => (
          <Axis key={axis}>
            <AxisTitle>{DONATION_CLICK_AXIS_LABEL[axis]}</AxisTitle>
            <RatioBarList items={toItems(axis, buckets)} unit="회" />
          </Axis>
        ))}
      </AxisList>
    </Section>
  );
}

export default DonationClickBreakdownSection;
