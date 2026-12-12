import styled from '@emotion/styled';
import { Bar, Line, ComposedChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { HourlySales } from '@@types/index';
import { Color } from '@resources/colors';
import { colFlex, rowFlex } from '@styles/flexStyles';

const CHART_HEIGHT_PX = 400;
const MOBILE_CHART_HEIGHT_PX = 260;

const ChartContainer = styled.div<{ isMobile: boolean }>`
  width: 100%;
  height: ${({ isMobile }) => (isMobile ? MOBILE_CHART_HEIGHT_PX : CHART_HEIGHT_PX)}px;
  border: 1px solid #eaeaea;
  border-radius: 8px;
  padding: 12px;
  box-sizing: border-box;
`;

const FallbackContainer = styled.div`
  width: 100%;
  height: 400px;
  font-size: 14px;
  color: #939393;
  ${colFlex({ justify: 'center', align: 'center' })};
`;

const Legend = styled.div`
  gap: 12px;
  padding-top: 12px;
  font-size: 12px;
  color: #000;
  ${rowFlex({ align: 'center' })};
`;

const LegendItem = styled.div`
  gap: 6px;
  ${rowFlex({ align: 'center' })};
`;

const LegendLine = styled.div<{ color: string }>`
  width: 17px;
  height: 0;
  border-top: 2px solid ${({ color }) => color};
`;

const LegendSquare = styled.div<{ color: string }>`
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background-color: ${({ color }) => color};
`;

const LegendTitle = styled.span``;

const xAxisFormatter = (hour: number) => `${hour}시`;

const revenueYAxisFormatter = (value: number) => (value >= 10000 ? `${(value / 10000).toFixed(0)}만원` : `${value.toLocaleString()}원`);

const orderCountYAxisFormatter = (value: number) => `${value}건`;

const Wrapper = styled.div`
  display: contents;
`;

// recharts YAxis 기본 폭이 60이다. 폰 폭(체험)에서는 좌우 여백 60+60 때문에 막대가 가운데로 몰려 여백과 축 폭을 줄인다
const CHART_LAYOUT = {
  default: { margin: { top: 5, right: 60, left: 60, bottom: 5 }, revenueAxisWidth: 60, orderCountAxisWidth: 60 },
  mobile: { margin: { top: 5, right: 4, left: 0, bottom: 5 }, revenueAxisWidth: 46, orderCountAxisWidth: 36 },
};

interface HourlySalesChartProps {
  salesByHour: HourlySales[];
  isMobile?: boolean;
}

function HourlySalesChart({ salesByHour, isMobile = false }: HourlySalesChartProps) {
  const hasData = salesByHour.some((item) => item.revenue > 0 || item.orderCount > 0);
  const layout = isMobile ? CHART_LAYOUT.mobile : CHART_LAYOUT.default;

  if (!hasData) {
    return <FallbackContainer>아직 시간대별 매출 데이터가 없어요</FallbackContainer>;
  }

  return (
    <Wrapper>
      <ChartContainer isMobile={isMobile}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={salesByHour} margin={layout.margin}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hour" tickFormatter={xAxisFormatter} />
            <YAxis yAxisId="revenue" width={layout.revenueAxisWidth} tickFormatter={revenueYAxisFormatter} />
            <YAxis yAxisId="orderCount" orientation="right" width={layout.orderCountAxisWidth} tickFormatter={orderCountYAxisFormatter} />
            <Tooltip
              labelFormatter={(hour) => `${hour}시`}
              formatter={(value: number, name: string) => {
                if (name === 'revenue') return [`${value.toLocaleString()}원`, '매출액'];
                return [`${value}건`, '주문 건수'];
              }}
            />
            <Bar yAxisId="revenue" dataKey="revenue" name="revenue" fill={Color.KIO_ORANGE} barSize={20} />
            <Line yAxisId="orderCount" dataKey="orderCount" name="orderCount" stroke={Color.GREEN} strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartContainer>
      <Legend>
        <LegendItem>
          <LegendSquare color={Color.KIO_ORANGE} />
          <LegendTitle>시간대별 매출액</LegendTitle>
        </LegendItem>
        <LegendItem>
          <LegendLine color={Color.GREEN} />
          <LegendTitle>시간대별 주문 건수</LegendTitle>
        </LegendItem>
      </Legend>
    </Wrapper>
  );
}

export default HourlySalesChart;
