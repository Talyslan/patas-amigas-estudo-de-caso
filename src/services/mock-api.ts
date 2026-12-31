import { env } from "@/config/env/env";

export async function mockApiResponse<T>(data: T): Promise<T> {
  const delay = env.NEXT_PUBLIC_MOCK_API_DELAY_MS;
  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  return structuredClone(data);
}
