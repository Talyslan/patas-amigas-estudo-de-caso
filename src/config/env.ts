import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_BASE_PATH: z
    .string()
    .trim()
    .default("")
    .transform((value) => (value === "/" ? "" : value.replace(/\/+$/, ""))),
  NEXT_PUBLIC_MOCK_API_DELAY_MS: z.coerce.number().int().nonnegative().default(0),
});

export const env = clientEnvSchema.parse({
  NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH,
  NEXT_PUBLIC_MOCK_API_DELAY_MS: process.env.NEXT_PUBLIC_MOCK_API_DELAY_MS,
});
