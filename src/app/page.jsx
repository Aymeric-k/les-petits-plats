import Header from './component/Header'
import styles from './page.module.css'
import Image from 'next/image'
import RecetteCard from './component/RecetteCard'
import recipes from '@/app/data/recipes.json'
import Link from 'next/link'
export default function Home() {
  return (
    <>
      <Header size='large'>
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
      </Header>
      <div className={styles.recipesGrid}>
        {recipes.map((recipe) => (
          <Link href={`/recette/${recipe.slug}`} key={recipe.slug} className={styles.cardLink}>
            <RecetteCard
              description={recipe.description}
              ingredients={recipe.ingredients}
              image={recipe.image}
              time={recipe.time}
              name={recipe.name}
            />
          </Link>
        ))}
      </div>
    </>
  )
}
