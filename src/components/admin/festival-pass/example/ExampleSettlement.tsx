import SettlementActions from '@components/admin/festival-pass/result/SettlementActions';
import SettlementLayout from '@components/admin/festival-pass/result/SettlementLayout';
import { EXAMPLE_DAY_COUNT, EXAMPLE_ORDER_REVENUE, EXAMPLE_SETTLEMENT } from '@constants/data/festivalPassExample';
import { formatLongDate } from '@utils/festivalPassTime';

const noop = () => undefined;

interface ExampleSettlementProps {
  expiresOn: string | null;
}

function ExampleSettlement({ expiresOn }: ExampleSettlementProps) {
  const expiryNotice = expiresOn ? `\n${formatLongDate(expiresOn)}이 지나도 계속 볼 수 있어요.` : '';

  return (
    <SettlementLayout
      orderRevenue={EXAMPLE_ORDER_REVENUE}
      dayCount={EXAMPLE_DAY_COUNT}
      draft={EXAMPLE_SETTLEMENT}
      notice={`적은 내용은 자동으로 저장돼요.${expiryNotice}`}
      actions={<SettlementActions sections={[]} isDisabled onSectionsChange={noop} onCopy={noop} onDownload={noop} onPrint={noop} />}
      isExample
      onChange={noop}
    />
  );
}

export default ExampleSettlement;
