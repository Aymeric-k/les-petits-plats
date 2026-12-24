'use client'
import { useEffect, useState } from 'react'
import Header from './Header'
import RecetteGrille from './RecetteGrille'

export default function Accueil({ recipes }) {
  const [recherche, setRecherche] = useState('')
  const [rechercheDiffusee, setRechercheDiffusee] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => {
      setRechercheDiffusee(recherche)
    }, 300)
    return () => {
      clearTimeout(timer)
    }
  }, [recherche])
  return (
    <>
      <Header page='home' recherche={recherche} setRecherche={setRecherche} />
      <RecetteGrille recipes={recipes} recherche={rechercheDiffusee} />
    </>
  )
}
