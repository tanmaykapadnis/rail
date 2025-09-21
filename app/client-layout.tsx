"use client"

import type React from "react"

import { Inter } from "next/font/google"
import { JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  preload: true,
})

export const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={`font-sans ${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      {children}
      <Analytics />
    </div>
  )
}

export default ClientLayout
