const STORAGE_KEY = 'inquiryDraft';

export interface InquiryDraft {
  title: string;
  contentPlaceholder?: string;
  replyEmail?: string;
}

// 이메일이 주소창과 방문 기록에 남지 않게 URL 대신 저장소로 새 탭에 넘긴다
export function saveInquiryDraft(draft: InquiryDraft): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

export function readInquiryDraft(): InquiryDraft | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearInquiryDraft(): void {
  localStorage.removeItem(STORAGE_KEY);
}
