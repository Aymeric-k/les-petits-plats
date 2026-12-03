import './globals.css'
import { Anton, Manrope } from 'next/font/google'

const anton = Anton({
  variable: '--font-anton',
  weight: '400',
  subsets: ['latin'],
})

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
})

export const metadata = {
  title: 'Les Petits Plats',
  description: "Carnets de recettes de l'entreprise les petits plats",
}

export default function RootLayout({ children }) {
  return (
    <html lang='fr' className={`${anton.variable} ${manrope.variable}`}>
      <body>
        {children}
        <footer className='site-footer'>
          <p>Copyright © 2025 - Les Petits Plats</p>
        </footer>
      </body>
    </html>
  )
}
