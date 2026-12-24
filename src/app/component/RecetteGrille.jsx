'use client'
import Link from 'next/link'
import RecetteCard from './RecetteCard'
import { useState } from 'react'
import styles from './RecetteGrille.module.css'
import Filter from './Filter'
import normaliserTexte from '../utils/normaliserTexte'

export default function RecetteGrille({ recipes }) {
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
  const FilterOptions = [
    { type: 'ingredients', title: 'Ingrédients', tags: ingredientsDisponible },
    { type: 'appliance', title: 'Appareils', tags: applianceDisponible },
    { type: 'ustensils', title: 'Ustensiles', tags: ustensilsDisponible },
  ]
  const ajouterTag = (type, tag) => {
    setFilterListe({ ...filterListe, [type]: [...filterListe[type], tag] })
  }
  const retirerTag = (type, tag) => {
    setFilterListe({
      ...filterListe,
      [type]: filterListe[type].filter((filter) => filter !== tag),
    })
  }
  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {FilterOptions.map((option, key) => (
            <Filter
              key={key}
              title={option.title}
              tagsAvailable={option.tags}
              ajouterTag={ajouterTag}
              type={option.type}
              filterListe={filterListe}
              retirerTag={retirerTag}
            />
          ))}
        </div>
        <p className={styles.count}>
          {recetteFiltre.length} {recetteFiltre.length > 1 ? 'recettes' : 'recette'}
        </p>
      </div>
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
    </>
  )
}
