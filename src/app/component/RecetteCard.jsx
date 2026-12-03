// props : description, ingredients, image, time, name
import Image from 'next/image'
import styles from './RecetteCard.module.css'
export default function RecetteCard({ image, time, name, description, ingredients }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={`/images/${image}`}
          fill={true}
          alt={name}
          sizes={'(max-width: 768px) 100vw, 380px'}
          className={styles.image}
        />
        <span className={styles.time}>{time}min</span>
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>{name}</h2>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Recette</h3>
          <p className={styles.description}>{description}</p>
        </section>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>Ingrédients</h3>
          <ul className={styles.ingredients}>
            {ingredients.map((ingredient) => {
              return (
                <li className={styles.ingredient} key={ingredient.ingredient}>
                  <p className={styles.ingredientName}>{ingredient.ingredient}</p>
                  <p className={styles.ingredientQuantity}>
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
      </div>
    </article>
  )
}
