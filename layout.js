import './globals.css'

export const metadata = {
  title: 'Forex Takip',
  description: 'Kişisel forex işlem defteri',
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
