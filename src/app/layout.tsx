import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Billions",
  description: "Billionaires list",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
