import { describe, expect, it } from "vitest";
import { formatCountValue, parseCountValue } from "@/lib/count-value/count-value";

describe("count-value helpers", () => {
  it("parses prefixed, suffixed and plain integers", () => {
    expect(parseCountValue("+45")).toEqual({ prefix: "+", value: 45, suffix: "" });
    expect(parseCountValue("+320")).toEqual({ prefix: "+", value: 320, suffix: "" });
    expect(parseCountValue("12")).toEqual({ prefix: "", value: 12, suffix: "" });
    expect(parseCountValue("80+")).toEqual({ prefix: "", value: 80, suffix: "+" });
  });

  it("parses decimal separators", () => {
    expect(parseCountValue("1.5")).toEqual({ prefix: "", value: 1.5, suffix: "" });
    expect(parseCountValue("1,5")).toEqual({ prefix: "", value: 1.5, suffix: "" });
    expect(parseCountValue("+2,5k")).toEqual({ prefix: "+", value: 2.5, suffix: "k" });
  });

  it("keeps prefixes and suffixes around numbers", () => {
    expect(parseCountValue("12%")).toEqual({ prefix: "", value: 12, suffix: "%" });
    expect(parseCountValue("~10+")).toEqual({ prefix: "~", value: 10, suffix: "+" });
  });

  it("falls back to zero with the display as prefix when there are no digits", () => {
    expect(parseCountValue("abc")).toEqual({ prefix: "abc", value: 0, suffix: "" });
    expect(parseCountValue("")).toEqual({ prefix: "", value: 0, suffix: "" });
    expect(parseCountValue("+")).toEqual({ prefix: "+", value: 0, suffix: "" });
  });

  it("formats current values rounded to integers", () => {
    expect(formatCountValue({ prefix: "+", value: 45, suffix: "" }, 0)).toBe("+0");
    expect(formatCountValue({ prefix: "+", value: 45, suffix: "" }, 23.4)).toBe("+23");
    expect(formatCountValue({ prefix: "+", value: 45, suffix: "" }, 23.6)).toBe("+24");
    expect(formatCountValue({ prefix: "", value: 80, suffix: "+" }, 80)).toBe("80+");
    expect(formatCountValue({ prefix: "+", value: 320, suffix: "%" }, 320)).toBe("+320%");
  });
});
