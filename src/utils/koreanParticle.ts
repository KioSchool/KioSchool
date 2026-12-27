const HANGUL_START = 0xac00;
const HANGUL_END = 0xd7a3;
const FINAL_CONSONANT_COUNT = 28;

// 한글로 끝나지 않으면 읽는 소리를 알 수 없어 둘 다 적는다
export function withObjectParticle(word: string): string {
  const code = word.charCodeAt(word.length - 1);
  if (Number.isNaN(code) || code < HANGUL_START || code > HANGUL_END) return `${word}을(를)`;

  const hasFinalConsonant = (code - HANGUL_START) % FINAL_CONSONANT_COUNT !== 0;
  return hasFinalConsonant ? `${word}을` : `${word}를`;
}
