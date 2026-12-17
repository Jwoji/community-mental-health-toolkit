
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Community Data | Governance Toolkit",
  description:
    "An open-source toolkit supporting community control, transparency and accountability in the governance of mental-health data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
