import Header from '@/app/component/Header'
import recipes from '@/app/data/recipes.json'
import styles from './page.module.css'
import { notFound } from 'next/navigation'
import Image from 'next/image'

export const instant = false

export async function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }))
}

export default async function PageRecette({ params }) {
  const slugRecipe = (await params).slug
  const recipeDetail = recipes.find((recipe) => recipe.slug === slugRecipe)

  if (!recipeDetail) {
    notFound()
  }

  return (
    <>
      <Header size='small' />

      <article className={styles.recipe}>
        <div className={styles.imageWrapper}>
          <Image
            className={styles.image}
            fill={true}
            preload={true}
            sizes='(max-width: 1024px) 100vw, 606px'
            alt={recipeDetail.name}
            src={`/images/${recipeDetail.image}`}
          />
        </div>
        <section className={styles.details}>
          <h1 className={styles.title}>{recipeDetail.name}</h1>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Temps de préparation</h2>
            <p className={styles.time}>{recipeDetail.time}min</p>
          </section>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Ingrédients</h2>
            <ul className={styles.list}>
              {recipeDetail.ingredients.map((ingredient) => {
                return (
                  <li className={styles.item} key={ingredient.ingredient}>
                    <p className={styles.itemName}>{ingredient.ingredient}</p>
                    <p className={styles.itemQuantity}>
                      {ingredient.quantity &&
                        (ingredient.unit
                          ? `${ingredient.quantity} ${ingredient.unit}`
                          : ingredient.quantity)}
                    </p>
                  </li>
                )
              })}
            </ul>
          </section>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Ustensiles nécessaires</h2>
            <ul className={styles.list}>
              {recipeDetail.ustensils.map((ustensil) => {
                return (
                  <li className={styles.item} key={ustensil}>
                    <p className={styles.itemName}>{ustensil}</p>
                  </li>
                )
              })}
            </ul>
          </section>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Appareils nécessaires</h2>
            <p className={styles.itemName}>{recipeDetail.appliance}</p>
          </section>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Recette</h2>
            <p className={styles.description}>{recipeDetail.description}</p>
          </section>
        </section>
      </article>
    </>
  )
}
