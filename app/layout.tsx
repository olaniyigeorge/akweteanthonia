import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anthonia Akouete | Operations Specialist",
  description:
    "Portfolio of Anthonia Akouete, a bilingual operations, customer support, and administration professional based in Lagos, Nigeria.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
