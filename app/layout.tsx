import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

// Задача 1. Шаблон заголовка "%s · Meetly", опис і openGraph (siteName, images: /og.jpg 1200×630),
// metadataBase з process.env.SITE_URL.
// Задача 2. Шрифти Inter і JetBrains Mono через next/font/google (subsets latin і cyrillic)
// зі змінними --font-inter і --font-jetbrains на <html>.
// Задача 3. ThemeProvider з @wrksz/themes/next (attribute="data-theme", defaultTheme="dark")
// і ThemeWrapper навколо Header, <main> і Footer; з <html> приберіть data-theme
// і додайте suppressHydrationWarning.
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Meetly — афіша IT-мітапів",
  description: "Онлайн і офлайн IT-мітапи для розробників і дизайнерів",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" data-theme="dark">
      <body>
        <NuqsAdapter>
          <Header />
          <main>{children}</main>
          <Footer />
        </NuqsAdapter>
      </body>
    </html>
  );
}
