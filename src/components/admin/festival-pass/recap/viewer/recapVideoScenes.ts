interface RecapVideoScene {
  startsAt: number;
  background: string;
  isLight: boolean;
}

/** RECAP을 만드는 프로그램이 모든 주점에 똑같이 쓰는 장면 시작 시각(초)과 배경색. 프로그램의 장면.js가 바뀌면 같이 바꾼다 */
export const RECAP_VIDEO_SCENES: RecapVideoScene[] = [
  { startsAt: 0, background: '#2b4bff', isLight: false },
  { startsAt: 4.5, background: '#ff3b6b', isLight: false },
  { startsAt: 10, background: '#ffd426', isLight: true },
  { startsAt: 16, background: '#ffd426', isLight: true },
  { startsAt: 21, background: '#17124a', isLight: false },
  { startsAt: 27, background: '#009b88', isLight: false },
  { startsAt: 32, background: '#ff6a13', isLight: false },
];

export const getSceneIndexAt = (seconds: number): number => Math.max(0, RECAP_VIDEO_SCENES.filter(({ startsAt }) => startsAt <= seconds).length - 1);

export const getSceneRange = (index: number, durationSeconds: number): [number, number] => [
  RECAP_VIDEO_SCENES[index].startsAt,
  RECAP_VIDEO_SCENES[index + 1]?.startsAt ?? durationSeconds,
];
