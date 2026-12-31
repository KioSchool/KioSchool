import styled from '@emotion/styled';
import type { FestivalPassSeason } from '@@types/festivalPassAdmin';
import NewCommonButton from '@components/common/button/NewCommonButton';
import { Color } from '@resources/colors';
import { getSeasonStatus, SEASON_STATUS, SEASON_STATUS_LABEL, SeasonStatus } from '@utils/festivalPassAdmin';
import { formatCurrency } from '@utils/formatNumber';

const Frame = styled.div`
  overflow-x: auto;
  border: 1px solid ${Color.BORDER_GREY};
  border-radius: 14px;
  background: ${Color.WHITE};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  color: ${Color.TEXT_DEFAULT};
  font-size: 15px;
  white-space: nowrap;
`;

const HeadCell = styled.th`
  padding: 12px 20px;
  background: #f7f8fa;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
`;

const Row = styled.tr`
  border-top: 1px solid ${Color.BORDER_GREY};
`;

const Cell = styled.td`
  padding: 14px 20px;
`;

const Name = styled.strong`
  color: ${Color.TEXT_STRONG};
`;

const RegularPrice = styled.del`
  margin-right: 8px;
  color: ${Color.TEXT_SUBTLE};
  font-size: 13px;
`;

const Badge = styled.span<{ status: SeasonStatus }>`
  padding: 4px 10px;
  border-radius: 13px;
  background: ${({ status }) => (status === SEASON_STATUS.ON_SALE ? Color.GREEN_FAINT : Color.GREY_FAINT)};
  color: ${({ status }) => (status === SEASON_STATUS.ON_SALE ? '#0a8f4f' : Color.TEXT_DEFAULT)};
  font-size: 13px;
  font-weight: 700;
`;

const HEADERS = ['시즌', '상태', '기간', '판매 시작일', '가격', '환불 규정', '산 주점', ''];

interface SeasonTableProps {
  seasons: FestivalPassSeason[];
  today: string;
  onEdit: (season: FestivalPassSeason) => void;
}

function SeasonTable({ seasons, today, onEdit }: SeasonTableProps) {
  return (
    <Frame>
      <Table>
        <thead>
          <tr>
            {HEADERS.map((header) => (
              <HeadCell key={header} scope="col" aria-label={header || '수정'}>
                {header}
              </HeadCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {seasons.map((season) => {
            const status = getSeasonStatus(season, today);
            return (
              <Row key={season.id}>
                <Cell>
                  <Name>{season.code}</Name>
                </Cell>
                <Cell>
                  <Badge status={status}>{SEASON_STATUS_LABEL[status]}</Badge>
                </Cell>
                <Cell>
                  {season.startsOn} ~ {season.endsOn}
                </Cell>
                <Cell>{season.onSaleFrom}</Cell>
                <Cell>
                  {season.price < season.regularPrice && <RegularPrice>{formatCurrency(season.regularPrice)}</RegularPrice>}
                  {formatCurrency(season.price)}
                </Cell>
                <Cell>{season.refundPolicyVersion}</Cell>
                <Cell>{season.inUse ? '있음' : '없음'}</Cell>
                <Cell>
                  <NewCommonButton type="button" size="xs" color="blue_gray" onClick={() => onEdit(season)}>
                    수정
                  </NewCommonButton>
                </Cell>
              </Row>
            );
          })}
        </tbody>
      </Table>
    </Frame>
  );
}

export default SeasonTable;
