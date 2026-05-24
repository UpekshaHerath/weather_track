export type ConditionBucket =
  | 'clearDay'
  | 'clearNight'
  | 'cloudyDay'
  | 'cloudyNight'
  | 'overcast'
  | 'rain'
  | 'thunder'
  | 'snow'
  | 'fog';

export const Gradients: Record<ConditionBucket, readonly [string, string, string]> = {
  clearDay: ['#4FA3FF', '#7DBCFF', '#FFD27A'],
  clearNight: ['#0B1220', '#1B2540', '#3B4A7A'],
  cloudyDay: ['#6D8DB2', '#A5BFD9', '#D9E4EF'],
  cloudyNight: ['#101729', '#1F2B45', '#404E70'],
  overcast: ['#525F73', '#7C8AA0', '#A6B2C5'],
  rain: ['#2C3E5E', '#4A6489', '#7B97BD'],
  thunder: ['#1A1F33', '#3B2F5C', '#6B4E9C'],
  snow: ['#9AB7D9', '#C9D8EC', '#F0F4FA'],
  fog: ['#7C8696', '#A8B2C0', '#D6DCE5'],
};

export const LightGradients: Record<ConditionBucket, readonly [string, string, string]> = {
  clearDay: ['#A8DCFF', '#CFE8FF', '#FFE7B5'],
  clearNight: ['#C7D2E6', '#DEE5F0', '#F0F4FA'],
  cloudyDay: ['#C7D6E5', '#DCE6F0', '#EEF3F8'],
  cloudyNight: ['#D2D7E1', '#E2E6ED', '#F1F3F7'],
  overcast: ['#CBD0D8', '#DDE1E7', '#EEF0F4'],
  rain: ['#B8C8DA', '#CFD9E6', '#E5ECF2'],
  thunder: ['#C2B7D4', '#D6CDE5', '#ECE5F2'],
  snow: ['#D8E5F3', '#EAF1F8', '#F5F9FC'],
  fog: ['#CDD2D9', '#DDE0E5', '#EEF0F2'],
};

export function getGradient(
  bucket: ConditionBucket,
  scheme: 'light' | 'dark'
): readonly [string, string, string] {
  return scheme === 'light' ? LightGradients[bucket] : Gradients[bucket];
}
