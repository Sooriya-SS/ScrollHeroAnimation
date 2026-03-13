import './globals.css'

export const metadata = {
  title: 'Scroll Hero Animation',
  description: 'Premium scroll-driven hero section with GSAP',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
