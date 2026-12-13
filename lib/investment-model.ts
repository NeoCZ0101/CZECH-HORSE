export function project(initial: number, monthly: number, rate: number, years: number) {
  const factor = (1 + rate / 100) ** (1 / 12);
  let balance = initial;
  const points = [{ balance, paid: initial }];
  for (let month = 1; month <= years * 12; month++) {
    balance = balance * factor + monthly;
    if (month % 12 === 0) points.push({ balance, paid: initial + monthly * month });
  }
  return points;
}
