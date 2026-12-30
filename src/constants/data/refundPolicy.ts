// '정할 것'은 팀이 아직 정하지 않은 값이다. 축제 패스를 팔기 전에 채워야 한다.
export const REFUND_POLICY_EFFECTIVE_DATE = '정할 것';

export const REFUND_CASES: string[][] = [
  ['입금이 확인되기 전', '전액 환불'],
  ['입금이 확인된 뒤', '환불되지 않음'],
  ['축제가 취소되어 하루도 영업하지 못한 경우', '전액 환불'],
  ['키오스쿨 장애로 축제 날 3시간 넘게 쓰지 못한 경우', '전액 환불'],
];

export const REFUND_REQUEST_DEADLINE = '2027년 6월 30일';
