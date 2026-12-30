import styled from '@emotion/styled';
import { useAtomValue } from 'jotai';
import type { FestivalPassRequest, FestivalPassStatus } from '@@types/festivalPass';
import { adminUserAtom } from '@jotai/admin/atoms';
import { Color, FestivalPassColor } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';
import { formatCurrency } from '@utils/formatNumber';
import InquiryLink from '@components/admin/festival-pass/common/InquiryLink';
import PassButton from '@components/admin/festival-pass/common/PassButton';

const BUTTON = { width: 352, height: 46, font: 15 };

const Card = styled.div`
  flex-shrink: 0;
  width: 400px;
  box-sizing: border-box;
  padding: 24px;
  gap: 14px;
  border-radius: 16px;
  background: ${FestivalPassColor.DARK_SURFACE};
  color: ${Color.WHITE};
  ${colFlex()}
`;

const Title = styled.strong`
  font-size: 22px;
  line-height: 1.4;
`;

const Description = styled.p`
  margin: 0;
  padding-bottom: 14px;
  border-bottom: 1px solid ${FestivalPassColor.DARK_LINE};
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
  line-height: 1.5;
  white-space: pre-line;
`;

const Row = styled.div`
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 14px;
  line-height: 24px;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Value = styled.strong`
  color: ${Color.WHITE};
  font-size: 16px;
`;

const Notice = styled.p`
  margin: 0;
  color: ${FestivalPassColor.DARK_TEXT};
  font-size: 13px;
  line-height: 20px;
  text-align: center;
`;

interface DepositStatusCardProps {
  status: FestivalPassStatus;
  request: FestivalPassRequest;
  onOpenCheckout: () => void;
  onOpenNameForm: () => void;
}

function DepositStatusCard({ status, request, onOpenCheckout, onOpenNameForm }: DepositStatusCardProps) {
  const user = useAtomValue(adminUserAtom);
  const { amount, depositorName, reportedDepositorName, overdue } = request;
  const amountLabel = formatCurrency(amount);
  const needsDepositorName = status === 'DEPOSIT_NOT_FOUND' || overdue;

  const inquiryLink = (
    <InquiryLink draft={{ title: `축제 패스 환불 (${depositorName})`, contentPlaceholder: '환불받을 계좌를 적어 주세요', replyEmail: user.email ?? undefined }}>
      문의하기
    </InquiryLink>
  );

  if (needsDepositorName) {
    return (
      <Card>
        <Title>입금을 확인하지 못했습니다</Title>
        <Description>
          {`${reportedDepositorName ?? depositorName} 이름으로 들어온 ${amountLabel}이 아직 없습니다.\n이미 보냈다면 보낸 이름을 알려 주시기 바랍니다.`}
        </Description>
        <Row>
          금액 <Value>{amountLabel}</Value>
        </Row>
        <Row>
          보내는 사람 이름 <Value>{depositorName}</Value>
        </Row>
        <PassButton {...BUTTON} onClick={onOpenNameForm}>
          이미 보냈어요
        </PassButton>
        <PassButton {...BUTTON} variant="outline" onClick={onOpenCheckout}>
          아직 안 보냈어요
        </PassButton>
        <Notice>환불이 필요하면 {inquiryLink}로 알려 주시기 바랍니다.</Notice>
      </Card>
    );
  }

  if (reportedDepositorName) {
    return (
      <Card>
        <Title>다시 확인하고 있습니다</Title>
        <Description>{`${reportedDepositorName} 이름으로 들어온 ${amountLabel}을 찾고 있습니다.\n확인되면 이메일로 알려 드립니다.`}</Description>
        <PassButton {...BUTTON} variant="outline" onClick={onOpenNameForm}>
          이름 고치기
        </PassButton>
        <Notice>환불이 필요하면 {inquiryLink}로 알려 주시기 바랍니다.</Notice>
      </Card>
    );
  }

  return (
    <Card>
      <Title>입금을 확인하고 있습니다</Title>
      <Description>{'보통 1시간 안에 확인됩니다. 확인되면\n이메일과 주점 대시보드로 알려 드립니다.'}</Description>
      <Row>
        금액 <Value>{amountLabel}</Value>
      </Row>
      <Row>
        보내는 사람 이름 <Value>{depositorName}</Value>
      </Row>
      <PassButton {...BUTTON} variant="outline" onClick={onOpenCheckout}>
        QR 다시 보기
      </PassButton>
      <Notice>
        입금이 확인되기 전까지는 환불받을 수 있습니다.
        <br />
        환불이 필요하면 {inquiryLink}로 알려 주시기 바랍니다.
        <br />
        1시간이 지나도 입금을 찾지 못하면
        <br />
        보낸 사람 이름을 다시 여쭤보겠습니다.
      </Notice>
    </Card>
  );
}

export default DepositStatusCard;
