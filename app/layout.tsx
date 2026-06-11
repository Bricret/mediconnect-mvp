import type { Metadata } from "next"
import { Inter, Source_Serif_4, IBM_Plex_Mono } from "next/font/google"

import "./globals.css"
import { PhoneFrame } from "@/components/phone-frame"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const ibmPlexMonoIbmPlexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext", "vietnamese"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
})

const sourceSerif4SourceSerif4 = Source_Serif_4({
  subsets: [
    "latin",
    "latin-ext",
    "cyrillic",
    "cyrillic-ext",
    "greek",
    "vietnamese",
  ],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-source-serif-4",
})

export const metadata: Metadata = {
  title: {
    default: "MediConnect — Telehealth Platform",
    template: "%s | MediConnect",
  },
  description:
    "Book virtual doctor visits, complete AI-assisted symptom triage, and join secure video consultations — all in one telehealth app.",
  keywords: [
    "telehealth",
    "telemedicine",
    "virtual doctor visit",
    "symptom checker",
    "video consultation",
    "MediConnect",
  ],
  authors: [{ name: "MediConnect" }],
  creator: "MediConnect",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MediConnect",
    title: "MediConnect — Telehealth Platform",
    description:
      "From symptom triage to live video visits — connect with licensed providers through MediConnect.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediConnect — Telehealth Platform",
    description:
      "AI-assisted triage, smart scheduling, and secure video consultations in one app.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

const interInter = Inter({
  subsets: [
    "latin",
    "latin-ext",
    "cyrillic",
    "cyrillic-ext",
    "greek",
    "greek-ext",
    "vietnamese",
  ],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        interInter.variable,
        sourceSerif4SourceSerif4.variable,
        ibmPlexMonoIbmPlexMono.variable
      )}
    >
      <body>
        <ThemeProvider>
          <PhoneFrame>{children}</PhoneFrame>
        </ThemeProvider>
      </body>
    </html>
  )
}
