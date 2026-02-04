export const makeIdFactory = () => {
  let i = 0;
  return (prefix: string) => `${prefix}-${++i}`;
};
