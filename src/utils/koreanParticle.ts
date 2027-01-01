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

const SUBJECT_PARTICLE = { FINAL: '은', VOWEL: '는', UNKNOWN: '은(는)' } as const;
const WITH_PARTICLE = { FINAL: '과', VOWEL: '와', UNKNOWN: '와(과)' } as const;
const NOMINATIVE_PARTICLE = { FINAL: '이', VOWEL: '가', UNKNOWN: '이(가)' } as const;

function pickParticle(word: string, particle: { FINAL: string; VOWEL: string; UNKNOWN: string }): string {
  const code = word.charCodeAt(word.length - 1);
  if (Number.isNaN(code) || code < HANGUL_START || code > HANGUL_END) return particle.UNKNOWN;
  return (code - HANGUL_START) % FINAL_CONSONANT_COUNT === 0 ? particle.VOWEL : particle.FINAL;
}

export const withTopicParticle = (word: string): string => `${word}${pickParticle(word, SUBJECT_PARTICLE)}`;

export const withAndParticle = (word: string): string => `${word}${pickParticle(word, WITH_PARTICLE)}`;

export const withSubjectParticle = (word: string): string => `${word}${pickParticle(word, NOMINATIVE_PARTICLE)}`;

const RIEUL_FINAL_INDEX = 8;
const NUMBER_FINAL_NOT_RIEUL = ['0', '3', '6'];

/** ㄹ 받침과 받침 없는 말에는 '로'가 붙는다. 숫자는 읽는 소리로 정한다 */
export function withDirectionParticle(word: string): string {
  const lastLetter = word.slice(-1);
  if (/\d/.test(lastLetter)) return NUMBER_FINAL_NOT_RIEUL.includes(lastLetter) ? `${word}으로` : `${word}로`;

  const code = lastLetter.charCodeAt(0);
  if (Number.isNaN(code) || code < HANGUL_START || code > HANGUL_END) return `${word}(으)로`;
  return [0, RIEUL_FINAL_INDEX].includes((code - HANGUL_START) % FINAL_CONSONANT_COUNT) ? `${word}로` : `${word}으로`;
}
