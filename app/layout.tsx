import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Postmortem Generator — Auto-generate postmortems from incident data',
  description: 'Generate structured postmortem documents automatically from incident timelines, chat logs, and metrics. Built for DevOps teams and SREs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c1346ff2-d63a-4e19-8b47-5753b108979e"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
