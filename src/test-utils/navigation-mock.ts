import { vi } from "vitest";

export const usePathnameMock = vi.fn();
export const useSearchParamsMock = vi.fn();
export const replaceMock = vi.fn();
export const pushMock = vi.fn();
export const redirectMock = vi.fn();

export const usePathname = () => usePathnameMock();

export const useSearchParams = () => useSearchParamsMock();

export const useRouter = () => ({ replace: replaceMock, push: pushMock });

export const redirect = (url: string) => redirectMock(url);
