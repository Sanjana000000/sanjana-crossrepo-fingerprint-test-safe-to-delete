export function alpha(values: number[]): number {
  let total = 0;
  for (const value of values) {
    if (value > 0) {
      total += value;
    } else {
      total -= value;
    }
  }
  return total;
}

export function beta(text: string): string {
  const words = text.split(' ');
  const result: string[] = [];
  for (const word of words) {
    if (word.length > 3) {
      result.push(word.toUpperCase());
    } else {
      result.push(word);
    }
  }
  return result.join(' ');
}

// end of file - T3 test comment
