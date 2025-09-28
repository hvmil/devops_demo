import './globals.css'

export const metadata = {
  title: 'wtf_is_devops',
  description: 'wtf_is_devops_by_hamil',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
