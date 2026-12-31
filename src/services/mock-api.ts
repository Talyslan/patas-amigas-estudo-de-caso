const readDelay = (): number => {
  const value = Number(process.env.NEXT_PUBLIC_MOCK_API_DELAY_MS ?? "0");
  return Number.isFinite(value) && value > 0 ? value : 0;
};

export async function mockApiResponse<T>(data: T): Promise<T> {
  const delay = readDelay();
  if (delay > 0) {
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  return structuredClone(data);
}
