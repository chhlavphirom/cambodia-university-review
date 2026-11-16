
import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageHtml from "@/components/LanguageHtml";

export const metadata: Metadata = {
  title: "Cambodia University Review | Find Your Future",
  description:
    "Explore higher education institutions in Cambodia and discover information to help plan your future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <body>
        <LanguageProvider>
          <LanguageHtml />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
