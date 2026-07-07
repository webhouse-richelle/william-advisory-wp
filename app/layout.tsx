import { Montserrat, Poppins } from "next/font/google"
import type { Metadata } from "next"
import { GoogleTagManager } from "@next/third-parties/google"

import "./globals.css"
import { AttributionCapture } from "@/components/attribution-capture"
import { EnquiryReferrerCapture } from "@/components/enquiry-referrer-capture"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SITE, SITE_NAME } from "@/lib/seo"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${montserrat.variable} font-sans antialiased`}
    >
      <body className="min-h-svh flex flex-col font-sans">
        {process.env.NODE_ENV === "production" && GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
        <AttributionCapture />
        <EnquiryReferrerCapture />
        <ThemeProvider>
          <SiteHeader />
          <div className="flex-1 pt-[5.5rem]">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
