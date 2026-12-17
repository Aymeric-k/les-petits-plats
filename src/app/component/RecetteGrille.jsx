'use client'
import Link from 'next/link'
import RecetteCard from './RecetteCard'
import { useState } from 'react'
import styles from './RecetteGrille.module.css'

export default function RecetteGrille({ recipes }) {
  const [filterListe, setFilterListe] = useState({
    ingredients: [],
    appliance: [],
    ustensils: [],
  })

  const recetteFiltre = recipes.filter(
    (recette) =>
      filterListe.appliance.every((appliance) => recette.appliance === appliance) &&
      filterListe.ustensils.every((ustensil) => recette.ustensils.includes(ustensil)) &&
      filterListe.ingredients.every((ingredientChoisi) =>
        recette.ingredients.some((ingredient) => ingredient.ingredient === ingredientChoisi)
      )
  )

  return (
    <div className={styles.recipesGrid}>
      {recetteFiltre.map((recipe) => (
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
  )
}
