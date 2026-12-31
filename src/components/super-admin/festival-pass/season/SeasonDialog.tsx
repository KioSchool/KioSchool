import { ChangeEvent, useState } from 'react';
import styled from '@emotion/styled';
import type { FestivalPassSeason, FestivalPassSeasonValues } from '@@types/festivalPassAdmin';
import DialogField from '@components/super-admin/festival-pass/dialog/DialogField';
import DialogNotice from '@components/super-admin/festival-pass/dialog/DialogNotice';
import PassAdminDialog from '@components/super-admin/festival-pass/dialog/PassAdminDialog';
import { FREE_TABLE_COUNT } from '@constants/festivalPass';
import useSuperAdminFestivalPass from '@hooks/super-admin/useSuperAdminFestivalPass';
import { rowFlex } from '@styles/flexStyles';
import { getSeasonError } from '@utils/festivalPassAdmin';
import { formatLongDate } from '@utils/festivalPassTime';

const CODE_MAX_LENGTH = 20;
const REFUND_POLICY_VERSION_MAX_LENGTH = 30;

const EMPTY_VALUES: FestivalPassSeasonValues = { code: '', startsOn: '', endsOn: '', onSaleFrom: '', price: 0, regularPrice: 0, refundPolicyVersion: '' };

const FieldRow = styled.div`
  gap: 12px;
  ${rowFlex()}
`;

const toDigits = (raw: string): number => Number(raw.replace(/\D/g, ''));

function getSaleNotice({ onSaleFrom, endsOn }: FestivalPassSeasonValues, today: string): string | null {
  if (endsOn < today) return null;
  const when = onSaleFrom <= today ? '저장하면 바로' : `${formatLongDate(onSaleFrom)}부터`;
  return `${when} 축제 패스를 팔아요.\n그때부터 테이블을 ${FREE_TABLE_COUNT + 1}개 이상으로 늘리려면 축제 패스가 있어야 해요.`;
}

interface SeasonDialogProps {
  season: FestivalPassSeason | null;
  seasons: FestivalPassSeason[];
  today: string;
  onClose: () => void;
  onDone: () => void;
}

/** 값을 고친 뒤 한 번 더 확인해야 저장된다. 판매 시작일부터 모든 주점의 테이블 수가 제한되기 때문이다 */
function SeasonDialog({ season, seasons, today, onClose, onDone }: SeasonDialogProps) {
  const { createSeason, updateSeason } = useSuperAdminFestivalPass();
  const initialValues: FestivalPassSeasonValues = season ?? EMPTY_VALUES;
  const [values, setValues] = useState(initialValues);
  const error = getSeasonError(values, seasons, season);
  const isDirty = (Object.keys(EMPTY_VALUES) as (keyof FestivalPassSeasonValues)[]).some((key) => values[key] !== initialValues[key]);

  const update = (next: Partial<FestivalPassSeasonValues>) => setValues((prev) => ({ ...prev, ...next }));
  const getDateProps = (key: 'startsOn' | 'endsOn' | 'onSaleFrom') => ({
    type: 'date',
    value: values[key],
    onChange: (event: ChangeEvent<HTMLInputElement>) => update({ [key]: event.target.value }),
  });
  const getPriceProps = (key: 'price' | 'regularPrice') => ({
    inputMode: 'numeric' as const,
    suffix: '원',
    value: values[key] ? values[key].toLocaleString() : '',
    onChange: (event: ChangeEvent<HTMLInputElement>) => update({ [key]: toDigits(event.target.value) }),
  });

  const { code, startsOn, endsOn, onSaleFrom, price, regularPrice, refundPolicyVersion } = values;
  const body = { code: code.trim(), startsOn, endsOn, onSaleFrom, price, regularPrice, refundPolicyVersion: refundPolicyVersion.trim() };

  return (
    <PassAdminDialog
      title={season ? '시즌 수정' : '시즌 등록'}
      submitLabel="저장하기"
      canSubmit={!error && isDirty}
      successMessage={`${body.code} 시즌을 저장했어요.`}
      failureMessage="시즌을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요."
      confirmNotice={getSaleNotice(values, today)}
      onSubmit={() => (season ? updateSeason(season.id, body) : createSeason(body))}
      onClose={onClose}
      onDone={onDone}
    >
      <DialogField
        label="시즌 이름"
        placeholder="예: 2027-SPRING"
        maxLength={CODE_MAX_LENGTH}
        value={code}
        onChange={(event) => update({ code: event.target.value })}
      />
      <FieldRow>
        <DialogField label="시작일" {...getDateProps('startsOn')} />
        <DialogField label="종료일" {...getDateProps('endsOn')} />
      </FieldRow>
      <DialogField label="판매 시작일" {...getDateProps('onSaleFrom')} />
      <FieldRow>
        <DialogField label="가격" {...getPriceProps('price')} />
        <DialogField label="정가" {...getPriceProps('regularPrice')} />
      </FieldRow>
      <DialogField
        label="환불 규정 버전"
        placeholder="예: 2027-01"
        maxLength={REFUND_POLICY_VERSION_MAX_LENGTH}
        value={refundPolicyVersion}
        onChange={(event) => update({ refundPolicyVersion: event.target.value })}
      />
      {season?.inUse && <DialogNotice>이미 산 주점이 있어요. 바꾼 가격과 환불 규정은 새로 사는 주점부터 적용돼요.</DialogNotice>}
      {error && isDirty && <DialogNotice isWarning>{error}</DialogNotice>}
    </PassAdminDialog>
  );
}

export default SeasonDialog;
