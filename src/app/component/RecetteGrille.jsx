'use client'
import Link from 'next/link'
import RecetteCard from './RecetteCard'
import { useState } from 'react'
import styles from './RecetteGrille.module.css'

export default function RecetteGrille({ recipes }) {
  const normaliserTexte = (texte) => {
    return texte.toLowerCase()
  }
  const [filterListe, setFilterListe] = useState({
    ingredients: [],
    appliance: [],
    ustensils: [],
  })
  const recetteFiltre = recipes.filter(
    (recette) =>
      filterListe.appliance.every(
        (appliance) => normaliserTexte(recette.appliance) === normaliserTexte(appliance)
      ) &&
      filterListe.ustensils.every((ustensilChoisi) =>
        recette.ustensils.some(
          (ustensil) => normaliserTexte(ustensil) === normaliserTexte(ustensilChoisi)
        )
      ) &&
      filterListe.ingredients.every((ingredientChoisi) =>
        recette.ingredients.some(
          (ingredient) =>
            normaliserTexte(ingredient.ingredient) === normaliserTexte(ingredientChoisi)
        )
      )
  )
  const recettesAppliance = recetteFiltre.map((recette) => {
    return normaliserTexte(recette.appliance)
  })
  const recettesApplianceUnique = [...new Set(recettesAppliance)]

  const recettesUstensils = recetteFiltre.flatMap((recette) => {
    return recette.ustensils.map((ustensil) => {
      return normaliserTexte(ustensil)
    })
  })
  const recetteUstensilsUnique = [...new Set(recettesUstensils)]

  const recettesIngredients = recetteFiltre.flatMap((recette) => {
    const recetteIngredientFiltre = recette.ingredients.map((ingredient) => {
      return normaliserTexte(ingredient.ingredient)
    })
    return recetteIngredientFiltre
  })

  const recettesIngredientUnique = [...new Set(recettesIngredients)]

  const ingredientsDisponible = recettesIngredientUnique.filter((ingredientUnique) => {
    return !filterListe.ingredients.includes(ingredientUnique)
  })
  const applianceDisponible = recettesApplianceUnique.filter((applianceUnique) => {
    return !filterListe.appliance.includes(applianceUnique)
  })
  const ustensilsDisponible = recetteUstensilsUnique.filter((ustensilsUnique) => {
    return !filterListe.ustensils.includes(ustensilsUnique)
  })
  const ajouterTag = (type, tag) => {
    setFilterListe({ ...filterListe, [type]: [...filterListe[type], tag] })
  }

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
