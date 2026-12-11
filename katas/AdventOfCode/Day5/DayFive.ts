export function microwaveButtonSum(
  rawButtons: string,
  maxPresses: number = Infinity,
  maxValue: number = Infinity
): number {
  const buttons = rawButtons
    .trim()
    .split(/\s+/)
    .map(btn => btn.slice(1, -1));

  const visited = new Set<number>([0]);
  let frontier = new Set<number>([0]);

  for (let press = 1; press <= maxPresses && frontier.size > 0; press++) {
    const nextFrontier = new Set<number>();

    for (const current of frontier) {
      for (const btn of buttons) {
        const nextVal = applyButton(current, btn);
        if (nextVal <= maxValue && !visited.has(nextVal)) {
          visited.add(nextVal);
          nextFrontier.add(nextVal);
        }
      }
    }

    frontier = nextFrontier;
  }

  let sum = 0;
  for (const num of visited) {
    sum += num;
  }

  return sum;
}

function applyButton(current: number, btn: string): number {
  if (btn === 'bksp') {
    return Math.floor(current / 10);
  }
  if (btn === 'oct') {
    return Number(current.toString(8));
  }
  if (btn.includes('->')) {
    const [from, to] = btn.split('->');
    return Number(String(current).replaceAll(from, to));
  }
  if (btn.startsWith('*')) {
    return current * Number(btn.slice(1));
  }
  if (btn.startsWith('/')) {
    return Math.floor(current / Number(btn.slice(1)));
  }

  return Number(`${current}${btn}`);
}