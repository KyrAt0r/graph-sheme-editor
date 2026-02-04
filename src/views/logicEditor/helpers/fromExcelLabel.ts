export const fromExcelLabel = (label: string): number => {
  const clean = label.trim().toUpperCase();
  let n = 0;
  for (let i = 0; i < clean.length; i += 1) {
    const code = clean.charCodeAt(i);
    if (code < 65 || code > 90) continue;
    n = n * 26 + (code - 64);
  }
  return n;
};
