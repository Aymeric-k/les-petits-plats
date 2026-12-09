import Header from './component/Header'
import styles from './page.module.css'
import RecetteCard from './component/RecetteCard'
import recipes from '@/app/data/recipes.json'
import Link from 'next/link'
export default function Home() {
  return (
    <>
      <Header page='home' />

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
