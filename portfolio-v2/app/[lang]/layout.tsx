import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "../globals.css";
import Navbar from "../ui/Navbar";
import ScrollToTop from "../ui/ScrollToTop";
import NotificationProvider from "../ui/NotificationProvider";
import { ThemeScript } from "../ui/ThemeButton";
import { locales } from "../i18n/config";
import { getDictionary, getLocale } from "../i18n/dictionaries";


const manropeRegular = Manrope({
  variable: "--font-manrope-regular",
  subsets: ["latin"],
})

// Pre-renders every page once per language (/en/..., /fi/...).
export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: "Akseli Rajahalme",
    description: dict.metadata.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { common } = await getDictionary();
  return (
    <html
      lang={await getLocale()}
      className={`${manropeRegular.variable} h-full antialiased`}
      // The theme script sets data-theme on <html> before React loads, so React must accept it.
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="bg-cover bg-center">
        <NotificationProvider closeLabel={common.close}>
          <ScrollToTop />
          <Navbar />
          {children}
        </NotificationProvider>
      </body>
    </html>
  );
}
