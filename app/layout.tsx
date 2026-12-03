import type { Metadata } from "next";
import "./globals.css";
import Menu from "@/components/Menu";

export const metadata: Metadata = {
  title: "Barnabas Adejo — Engineer / Builder",
  description: "Electrical and Electronics Engineering student building toward AI Engineering.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<Menu /></body>
    </html>
  );
}
