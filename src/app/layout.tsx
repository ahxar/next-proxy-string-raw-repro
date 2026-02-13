import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Next Proxy String.raw Repro",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
