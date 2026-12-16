const MANWON_PER_CHEONMAN = 1000;
const MANWON_PER_EOK = 10000;

const roundToCheonman = (manwon: number) => Math.max(0, Math.round(manwon / MANWON_PER_CHEONMAN) * MANWON_PER_CHEONMAN);

export function formatKoreanRevenue(manwon: number): string {
  const total = roundToCheonman(manwon);
  if (total === 0) return '0';
  const eok = Math.floor(total / MANWON_PER_EOK);
  const cheonman = Math.floor((total % MANWON_PER_EOK) / MANWON_PER_CHEONMAN);
  if (eok === 0) return `${cheonman}천만`;
  if (cheonman === 0) return `${eok}억`;
  return `${eok}억 ${cheonman}천만`;
}

// 올라가는 도중 '2억'처럼 천만 자리가 빠지면 글자가 줄었다 늘며 흔들려서, 목표에 닿기 전에는 '2억 0천만'으로 쓴다
export function formatKoreanRevenueCountUp(manwon: number, target: number): string {
  const total = roundToCheonman(manwon);
  if (total >= roundToCheonman(target)) return formatKoreanRevenue(target);
  const eok = Math.floor(total / MANWON_PER_EOK);
  if (eok === 0) return formatKoreanRevenue(total);
  const cheonman = Math.floor((total % MANWON_PER_EOK) / MANWON_PER_CHEONMAN);
  return `${eok}억 ${cheonman}천만`;
}
