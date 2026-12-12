export type PreparationKind = 'device' | 'account' | 'qr' | 'phone';

interface InfoPreparation {
  kind: PreparationKind;
  title: string;
  description: string;
  shortDescription: string;
}

export const INFO_PREPARATIONS: InfoPreparation[] = [
  {
    kind: 'device',
    title: '노트북·PC·태블릿',
    description: '운영진 화면에 접속할 기기입니다. 여러 대를 함께 사용할 수 있습니다.',
    shortDescription: '운영진 화면을 여는 기기',
  },
  { kind: 'account', title: '주점 계좌 하나', description: '손님이 송금할 계좌입니다. 가입할 때 등록합니다.', shortDescription: '손님이 송금할 계좌' },
  { kind: 'qr', title: '테이블 QR', description: '테이블 수만큼 출력해 테이블에 부착합니다.', shortDescription: '테이블 수만큼 출력' },
  {
    kind: 'phone',
    title: '손님 폰',
    description: '손님은 각자 휴대폰으로 QR을 찍습니다. 앱 설치가 필요 없습니다.',
    shortDescription: '앱 설치 없이 QR로 주문',
  },
];

export const INFO_CASES = [
  {
    organization: '하우스파티 운영팀',
    event: '건국대학교 축제',
    title: '피크 타임에도 안정적으로 운영했어요',
    quote: '예상보다 손님이 훨씬 많아 밀렸을 때, 키오스쿨 덕분에 운영이 가능했어요. 주문 실수도 확실히 줄었습니다.',
    metrics: [
      { value: '5점', label: '만족도' },
      { value: 'PC + 태블릿', label: '사용 기기' },
    ],
  },
  {
    organization: '생명과학대학 학생회',
    event: '건국대학교 축제',
    title: '카운터와 주방이 떨어져 있어도',
    quote: '카운터와 주방이 떨어져 있어도 동시에 주문 현황을 확인할 수 있었어요. 인력 업무가 확실히 줄었습니다.',
    metrics: [
      { value: '5점', label: '만족도' },
      { value: '인력 감소', label: '가장 큰 변화' },
    ],
  },
  {
    organization: '사회환경공학부 학생회',
    event: '건국대학교 축제',
    title: '테이블을 28개에서 45개로',
    quote: '돈 관리와 주문 관리가 동시에 개선됐어요. 키오스쿨 덕분에 테이블을 28개에서 45개로 늘릴 수 있었습니다.',
    metrics: [
      { value: '45개', label: '테이블 수' },
      { value: '1.6배', label: '규모' },
    ],
  },
  {
    organization: '컴퓨터공학부 학생회',
    title: '홀과 주방 소통이 원활해졌어요',
    quote: '홀과 주방 소통이 원활해지고, 카운터와 홀 인력이 많이 줄었어요. 상품별 판매량으로 재고 파악도 쉬웠습니다.',
    metrics: [
      { value: '5점', label: '만족도' },
      { value: '3일', label: '운영 기간' },
    ],
  },
];
