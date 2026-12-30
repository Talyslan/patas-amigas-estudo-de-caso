export type CountValue = {
  prefix: string;
  value: number;
  suffix: string;
};

const COUNT_PATTERN = /^(\D*)(\d+(?:[.,]\d+)?)(\D*)$/;

export function parseCountValue(display: string): CountValue {
  const match = COUNT_PATTERN.exec(display);
  if (!match) {
    return { prefix: display, value: 0, suffix: "" };
  }
  const [, prefix, numeric, suffix] = match;
  return {
    prefix,
    value: Number(numeric.replace(",", ".")),
    suffix,
  };
}

export function formatCountValue(parsed: CountValue, current: number): string {
  return `${parsed.prefix}${Math.round(current)}${parsed.suffix}`;
}
