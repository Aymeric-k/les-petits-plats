import Image from 'next/image'
import styles from './Header.module.css'

// Props size, children
export default function Header({ children, size }) {
  return (
    <header className={`${styles.header} ${styles[`header-${size}`]}`}>
      <Image
        src={'/Logo.svg'}
        height={40}
        width={320}
        alt='logo Les Petits Plats'
        className={styles.logo}
      />

      {children}
    </header>
  )
}
