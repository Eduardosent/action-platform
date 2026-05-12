import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl'
import "./globals.css";
import { getAppMessages, getUserLocale } from "@/config/locale";
import { AuthProvider, ReactQueryProvider, SolanaProvider, ThemeProvider } from "@/providers";

import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Action Finance | RWA Investment",
  description: "Real-world asset tokenization platform on Solana.",
  openGraph: {
    title: "Action Finance | RWA Investment",
    description: "Real-world asset tokenization platform on Solana.",
    url: "",
    type: "website",
    images: [
      {
        url: "/act-logo.png", 
        width: 500,
        height: 500,
        alt: "Action Protocol Logo",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getUserLocale();
  const messages = await getAppMessages(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.className} bg-[#020617] text-white antialiased`}>
        <ReactQueryProvider>
          <AuthProvider>
            <NextIntlClientProvider locale={locale} messages={messages}>
              <SolanaProvider>
                <ThemeProvider
                  attribute="class" 
                  defaultTheme="light" // light by default
                  enableSystem={false}
                  disableTransitionOnChange
                >
                {children}
                <Toaster position="top-right" richColors closeButton />
                </ThemeProvider>
              </SolanaProvider>
            </NextIntlClientProvider>
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}