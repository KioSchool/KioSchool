export const ONBOARDING_STEP = {
  INFO: 'info',
  PAYMENT: 'payment',
  TABLES: 'tables',
  MENU: 'menu',
  PRACTICE: 'practice',
  COMPLETE: 'complete',
} as const;

export type OnboardingStep = typeof ONBOARDING_STEP[keyof typeof ONBOARDING_STEP];

export const ONBOARDING_MIN_TABLE_COUNT = 2;

export const ONBOARDING_STEP_CARDS: StepCardItem[] = [
  {
    step: ONBOARDING_STEP.INFO,
    stepNumber: 1,
    title: '주점 기본 정보',
    description: '‘주점 정보 관리’ 페이지에서 주점명, 대표 사진, 주점 설명을 입력하고 저장하면 이 단계가 완료됩니다.',
    hint: '입력한 정보는 손님 주문 화면 맨 위에 표시됩니다. 공지사항은 비워 두어도 됩니다.',
  },
  {
    step: ONBOARDING_STEP.PAYMENT,
    stepNumber: 2,
    title: '계산 방식',
    description: '‘계산 방식’ 페이지에서 선불과 후불 중 하나를 선택해 저장하면 이 단계가 완료됩니다.',
    hint: '선택한 방식에 따라 손님 주문 화면과 실시간 주문 화면이 달라집니다. 축제 전까지는 설정 > 계산 방식에서 언제든 바꿀 수 있습니다.',
  },
  {
    step: ONBOARDING_STEP.TABLES,
    stepNumber: 3,
    title: '테이블 설정 및 배치',
    description: '‘실시간 테이블 관리’ 페이지에서 테이블을 2개 이상 만들어 1개 이상 배치하고, 전체 QR을 다운로드하면 이 단계가 완료됩니다.',
    hint: '실제 자리대로 배치해 두면 축제 당일 주문이 들어온 테이블을 바로 찾을 수 있습니다. 다음에 누를 버튼은 화면에서 안내합니다.',
  },
  {
    step: ONBOARDING_STEP.MENU,
    stepNumber: 4,
    title: '상품 등록',
    description: '‘상품 관리’ 페이지에서 상품을 1개 이상 등록하면 이 단계가 완료됩니다.',
    hint: '손님 주문 화면에서는 상품이 카테고리별로 나뉘어 표시됩니다. 카테고리는 ‘카테고리 관리’ 페이지에서 정할 수 있고, ‘기본 메뉴’를 그대로 써도 됩니다.',
  },
  {
    step: ONBOARDING_STEP.PRACTICE,
    stepNumber: 5,
    title: '운영 연습',
    description: '1번 테이블과 내 휴대폰으로 주문 1건을 처음부터 끝까지 처리해 봅니다. 축제 당일 가장 자주 누르는 버튼을 미리 눌러 볼 수 있습니다.',
    hint: '연습 주문은 연습이 끝나면 취소 처리되어 매출과 통계에 반영되지 않습니다.',
  },
];

export const ONBOARDING_HEADER_COPY = {
  progress: {
    title: '축제 전에 키오스쿨을 미리 써 봐요',
    description: '단계마다 실제 페이지에서 직접 설정하고, 마지막에는 내 휴대폰으로 주문을 넣어 처음부터 끝까지 처리해 봅니다. 약 20분 걸립니다.',
  },
  done: {
    title: '오픈 준비를 모두 마쳤습니다',
    description: '준비한 내용은 메뉴의 각 설정 페이지에서 언제든 바꿀 수 있습니다.',
  },
};

export const ONBOARDING_GUIDE_LABEL = {
  DEFAULT: '여기를 눌러 주세요',
  TABLE_COUNT: '2개 이상으로 정해 주세요',
  TABLE_LAYOUT: '빈 칸을 눌러 주세요',
};

export const ONBOARDING_ACTION = {
  NAVIGATE: 'navigate',
  PRACTICE_START: 'practice_start',
  PRACTICE_SKIP: 'practice_skip',
} as const;

export type OnboardingAction = typeof ONBOARDING_ACTION[keyof typeof ONBOARDING_ACTION];

export const PRACTICE_TABLE_NUMBER = 1;

export const PRACTICE_PAGE = {
  TABLE: 'table',
  ORDER: 'order',
} as const;

export type PracticePage = typeof PRACTICE_PAGE[keyof typeof PRACTICE_PAGE];

export const PRACTICE_PAGE_MOVE_LABEL: Record<PracticePage, string> = {
  table: '실시간 테이블 관리로 이동',
  order: '실시간 주문 조회로 이동',
};

export interface PracticeStepCopy {
  title: string;
  where: string;
  page: PracticePage;
  description: string;
}

export const PREPAID_PRACTICE_STEPS: PracticeStepCopy[] = [
  {
    title: '1번 테이블 사용 시작',
    where: '실시간 테이블 관리',
    page: PRACTICE_PAGE.TABLE,
    description: '오른쪽 아래 ‘사용 시작’ 버튼을 눌러 1번 테이블을 활성화합니다. 사용을 시작한 테이블에서만 손님이 주문할 수 있습니다.',
  },
  {
    title: '내 휴대폰으로 주문하기',
    where: '1번 테이블 QR',
    page: PRACTICE_PAGE.TABLE,
    description: '‘QR’ 버튼을 누르면 1번 테이블 QR이 표시됩니다. 휴대폰 카메라로 QR을 찍어 메뉴 1개를 주문해 주세요. 송금은 하지 않아도 됩니다.',
  },
  {
    title: '결제 확인',
    where: '실시간 주문 조회',
    page: PRACTICE_PAGE.ORDER,
    description: '방금 주문한 내역이 ‘주문 완료’에 표시됩니다. 축제 때는 입금을 확인한 뒤 누르는 버튼이지만, 연습에서는 바로 ‘결제 확인’ 버튼을 눌러 주세요.',
  },
  {
    title: '서빙 완료',
    where: '실시간 주문 조회',
    page: PRACTICE_PAGE.ORDER,
    description: '‘결제 완료’에서 1번 테이블 주문을 누른 뒤 ‘서빙 완료’ 버튼을 눌러 주세요. 메뉴가 여러 개면 메뉴별로 서빙 수량을 체크할 수도 있습니다.',
  },
  {
    title: '사용 종료',
    where: '실시간 테이블 관리',
    page: PRACTICE_PAGE.TABLE,
    description: '손님이 나가면 오른쪽 아래 ‘사용 종료’ 버튼을 눌러 1번 테이블을 비활성화합니다. 다음 손님은 다시 ‘사용 시작’을 누른 뒤 주문할 수 있습니다.',
  },
];

export const POSTPAID_PRACTICE_STEPS: PracticeStepCopy[] = [
  PREPAID_PRACTICE_STEPS[0],
  {
    ...PREPAID_PRACTICE_STEPS[1],
    description: '‘QR’ 버튼을 누르면 1번 테이블 QR이 표시됩니다. 휴대폰 카메라로 QR을 찍어 메뉴 1개를 주문해 주세요.',
  },
  {
    title: '주문 받기',
    where: '실시간 주문 조회',
    page: PRACTICE_PAGE.ORDER,
    description: '방금 주문한 내역이 ‘새 주문’에 표시됩니다. ‘주문 받기’ 버튼을 눌러 주문을 ‘조리 중’으로 넘깁니다.',
  },
  {
    title: '서빙 완료',
    where: '실시간 주문 조회',
    page: PRACTICE_PAGE.ORDER,
    description: '‘조리 중’에서 1번 테이블 주문을 누른 뒤 ‘서빙 완료’ 버튼을 눌러 주세요. 메뉴가 여러 개면 메뉴별로 서빙 수량을 체크할 수도 있습니다.',
  },
  {
    title: '계산하기',
    where: '실시간 테이블 관리',
    page: PRACTICE_PAGE.TABLE,
    description:
      '손님이 나갈 때 오른쪽 아래 ‘계산하기’ 버튼을 눌러 계산서를 확인하고 ‘계산 완료’ 버튼을 누릅니다. 계산을 마치면 1번 테이블 사용도 함께 종료됩니다.',
  },
];

export const PRACTICE_IN_USE_DESCRIPTION =
  '1번 테이블이 이미 사용 중입니다. 오른쪽 아래 ‘사용 종료’ 버튼을 눌러 비운 뒤 ‘사용 시작’ 버튼을 눌러 다시 활성화합니다.';

export const PRACTICE_OTHER_ORDER_NOTICE = '연습 주문만 취소했습니다. 1번 테이블에 다른 주문이 남아 있어 사용 종료는 하지 않았습니다.';

export const PRACTICE_QR_GUIDE = '휴대폰 카메라로 이 QR을 찍어 주문해 주세요. 휴대폰이 없으면 아래 ‘주문 화면 열기’ 버튼을 눌러 PC에서 주문합니다.';

export const ONBOARDING_HINT_COPY = {
  payment: {
    title: '계산 방식을 선택해 주세요',
    description: '선불과 후불 중 하나를 선택하고 ‘저장’ 버튼을 누르면 계산 방식 단계가 완료되고 오픈 준비 화면으로 돌아갑니다.',
  },
  qr: {
    title: '테이블 QR을 다운로드해 주세요',
    description:
      '손님은 테이블에 붙은 QR로 주문합니다. ‘테이블 설정’ 버튼을 누른 뒤 ‘전체 QR’의 ‘다운로드’ 버튼을 누르면 테이블 설정 단계가 완료되고 오픈 준비 화면으로 돌아갑니다.',
  },
};

export interface OnboardingStepDefinition {
  step: OnboardingStep;
  label: string;
}

export interface StepActionItem {
  label: string;
  type: OnboardingAction;
  path: string;
  color?: 'kio_orange' | 'blue_gray';
}

export interface StepCardItem {
  step: OnboardingStep;
  stepNumber: number;
  title: string;
  description: string;
  hint: string;
}
