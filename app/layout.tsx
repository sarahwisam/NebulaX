import './globals.css'

export const metadata = {
  title: 'Next.js 15 + Tailwind Starter',
  description: 'Full starter with App Router and Tailwind CSS.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  )
}
