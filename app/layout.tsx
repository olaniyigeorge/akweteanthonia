import type { Metadata } from "next";
import "./globals.css";

const title = "Anthonia Akouete | Operations Specialist";
const description =
  "Bilingual Operations Specialist, Executive Assistant, and Customer Experience professional with 9+ years of experience in workflow coordination, multichannel support, billing administration, SOP documentation, and automation.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Anthonia Akouete",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
