import type { ReactNode } from "react";
import { Heading } from "@/components/ui/primitives/Heading";
import { Stack } from "@/components/ui/primitives/Stack";

type FooterColumnProps = {
  title: string;
  tone?: "default" | "dark";
  children: ReactNode;
};

export function FooterColumn({ title, tone = "default", children }: FooterColumnProps) {
  return (
    <Stack gap="sm">
      <Heading level={3} tone={tone === "dark" ? "inverted" : "default"} transform="uppercase">
        {title}
      </Heading>
      {children}
    </Stack>
  );
}
