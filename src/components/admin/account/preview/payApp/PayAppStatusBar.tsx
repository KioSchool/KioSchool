import styled from '@emotion/styled';
import { rowFlex } from '@styles/flexStyles';

const SIGNAL_BAR_HEIGHTS = [7, 10, 14, 18];

const Container = styled.div`
  flex-shrink: 0;
  height: 56px;
  font-size: 19px;
  font-weight: 700;
  ${rowFlex({ justify: 'space-between', align: 'center' })}
`;

const Icons = styled.div`
  gap: 8px;
  ${rowFlex({ align: 'center' })}
`;

const Signal = styled.div`
  gap: 3px;
  ${rowFlex({ align: 'end' })}
`;

const SignalBar = styled.span<{ barHeight: number }>`
  width: 5px;
  height: ${({ barHeight }) => barHeight}px;
  border-radius: 1px;
  background: currentColor;
`;

const Battery = styled.div`
  box-sizing: border-box;
  width: 30px;
  height: 17px;
  padding: 2px;
  border: 2px solid currentColor;
  border-radius: 5px;
`;

const BatteryLevel = styled.div`
  height: 100%;
  border-radius: 1px;
  background: currentColor;
`;

function PayAppStatusBar() {
  return (
    <Container>
      9:41
      <Icons>
        <Signal>
          {SIGNAL_BAR_HEIGHTS.map((height) => (
            <SignalBar key={height} barHeight={height} />
          ))}
        </Signal>
        <Battery>
          <BatteryLevel />
        </Battery>
      </Icons>
    </Container>
  );
}

export default PayAppStatusBar;
