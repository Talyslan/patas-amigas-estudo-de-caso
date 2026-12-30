import type { ReactNode } from "react";

type RootDocumentProps = {
  children: ReactNode;
  fontVariables: string;
};

export function RootDocument({ children, fontVariables }: RootDocumentProps) {
  return (
    <html lang="pt-BR" className={fontVariables} data-scroll-behavior="smooth">
      <body className="overflow-x-clip antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
