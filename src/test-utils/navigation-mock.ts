import { vi } from "vitest";

export const usePathnameMock = vi.fn();
export const replaceMock = vi.fn();
export const pushMock = vi.fn();

export const usePathname = () => usePathnameMock();

export const useRouter = () => ({ replace: replaceMock, push: pushMock });
