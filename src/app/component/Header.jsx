import Image from 'next/image'
import styles from './Header.module.css'
import Link from 'next/link'

// Props size, children
export default function Header({ size = 'large', page }) {
  const searchComponent = () => {
    return (
      <>
        <h1 className={styles.title}>
          Découvrez nos recettes du quotidien, simples et délicieuses
        </h1>
        <form action='' className={styles.search}>
          <input
            type='text'
            className={styles.searchInput}
            placeholder='Rechercher une recette, un ingrédient, ...'
            aria-label='Barre de recherche'
          />
          <button aria-label='Bouton de recherche' className={styles.searchButton}>
            <Image src={'/icons/search.svg'} width={28} height={28} alt='' />
          </button>
        </form>
      </>
    )
  }
  const notFoundComponent = () => {
    return (
      <>
        <h1 className={styles.notFoundTitle}>404 :(</h1>
        <p className={styles.notFoundText}>La page que vous demandez est introuvable.</p>
      </>
    )
  }
  const returnContent = () => {
    switch (page) {
      case 'home':
        return searchComponent()
      case '404':
        return notFoundComponent()
      default:
        return null
    }
  }
  return (
    <header className={`${styles.header} ${styles[`header-${size}`]}`}>
      <Link href={'/'} className={styles.logo}>
        <Image src={'/Logo.svg'} height={40} width={320} alt='Les Petits Plats – accueil' />
      </Link>

      {returnContent()}
    </header>
  )
}
