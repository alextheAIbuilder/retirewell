import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetireWell | Your Retirement. Your Rules.",
  description:
    "Premium retirement planning services. 401k, IRA, Social Security optimization, Estate planning, and Medicare guidance. Your financial future, expertly managed.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
