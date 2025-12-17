export const calculateStats = (data: number[]) => {
  if (data.length === 0) return null;

  data.sort((a, b) => a - b);

  const sum = data.reduce((acc, val) => acc + val, 0);
  const mean = sum / data.length;

  const mid = Math.floor(data.length / 2);
  const median = data.length % 2 !== 0 ? data[mid] : (data[mid - 1] + data[mid]) / 2;

  const modeMap: Record<number, number> = {};
  let maxCount = 0;
  data.forEach((val) => {
    modeMap[val] = (modeMap[val] || 0) + 1;
    if (modeMap[val] > maxCount) maxCount = modeMap[val];
  });
  const mode = Object.keys(modeMap)
    .map(Number)
    .filter((key) => modeMap[key] === maxCount);

  const variance =
    data.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / data.length;
  const stdDev = Math.sqrt(variance);

  return {
    mean,
    median,
    mode: mode.length === data.length ? [] : mode, // If all unique, no mode
    stdDev,
    min: data[0],
    max: data[data.length - 1],
    count: data.length,
    sum
  };
};

export const parseInput = (input: string): number[] => {
  return input
    .split(/[\s,]+/)
    .map((val) => parseFloat(val))
    .filter((val) => !isNaN(val));
};
