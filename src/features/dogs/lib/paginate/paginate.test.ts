import { describe, expect, it } from "vitest";
import { DOG_LIST_PER_PAGE, paginate, totalPagesFor } from "@/features/dogs/lib/paginate/paginate";

const items = Array.from({ length: 12 }, (_, index) => index + 1);

describe("paginate", () => {
  it("uses twenty-four items per page by default", () => {
    expect(DOG_LIST_PER_PAGE).toBe(24);
  });

  it("computes total pages with a minimum of one", () => {
    expect(totalPagesFor(0)).toBe(1);
    expect(totalPagesFor(1)).toBe(1);
    expect(totalPagesFor(12)).toBe(1);
    expect(totalPagesFor(24)).toBe(1);
    expect(totalPagesFor(25)).toBe(2);
    expect(totalPagesFor(48)).toBe(2);
    expect(totalPagesFor(5, 2)).toBe(3);
  });

  it("returns all items on the first page without next navigation", () => {
    expect(paginate(items, 1)).toEqual({
      page: 1,
      totalPages: 1,
      totalItems: 12,
      pageItems: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      hasPrev: false,
      hasNext: false,
    });
  });

  it("returns the second page slice with previous navigation for larger lists", () => {
    const larger = Array.from({ length: 48 }, (_, index) => index + 1);
    expect(paginate(larger, 2)).toEqual({
      page: 2,
      totalPages: 2,
      totalItems: 48,
      pageItems: [
        25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
        48,
      ],
      hasPrev: true,
      hasNext: false,
    });
  });

  it("clamps pages below one, above the total and non-finite or fractional values", () => {
    expect(paginate(items, 0).page).toBe(1);
    expect(paginate(items, -3).page).toBe(1);
    expect(paginate(items, 9).page).toBe(1);
    expect(paginate(items, 9).pageItems).toEqual(items);
    expect(paginate(items, Number.NaN).page).toBe(1);
    expect(paginate(items, Number.POSITIVE_INFINITY).page).toBe(1);
    expect(paginate(items, 2.9).page).toBe(1);
  });

  it("handles empty lists with a single empty page", () => {
    expect(paginate([], 1)).toEqual({
      page: 1,
      totalPages: 1,
      totalItems: 0,
      pageItems: [],
      hasPrev: false,
      hasNext: false,
    });
    expect(paginate([], 5).page).toBe(1);
  });

  it("supports a custom page size", () => {
    const result = paginate([1, 2, 3, 4, 5], 2, 2);

    expect(result.page).toBe(2);
    expect(result.totalPages).toBe(3);
    expect(result.pageItems).toEqual([3, 4]);
    expect(result.hasPrev).toBe(true);
    expect(result.hasNext).toBe(true);
  });
});
