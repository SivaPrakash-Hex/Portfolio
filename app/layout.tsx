import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "@/styles/globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import PageTransitionWrapper from "@/components/PageTransitionWrapper"
import { BlobProvider } from "@/components/BlobAssistant"
import { cn } from "@/lib/utils"
import dynamic from "next/dynamic"
import ClientBody from "./ClientBody"

const MascotManager = dynamic(() => import("@/components/MascotManager"), { ssr: false })
const PuppyManager = dynamic(() => import("@/components/PuppyManager"), { ssr: false })
const PlanetManager = dynamic(() => import("@/components/PlanetManager"), { ssr: false })

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Shiva | Creative Front-End Developer",
  description: "Creative Front-End Developer & AI Enthusiast",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Shiva | Portfolio",
    description: "Creative Front-End Developer & AI Enthusiast",
    url: "https://localhost/",
    siteName: "Shiva Portfolio",
    type: "website"
  },
  metadataBase: new URL("https://localhost")
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("relative isolate min-h-dvh bg-radial-glow font-sans antialiased", inter.variable)}>
        <BlobProvider>
          <Navbar />
          <ClientBody>{children}</ClientBody>
          <Footer />
          <MascotManager />
          <PuppyManager />
        </BlobProvider>
      </body>
    </html>
  )
}
