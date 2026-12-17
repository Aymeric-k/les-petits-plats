import Header from './component/Header'
import styles from './page.module.css'
import RecetteGrille from './component/RecetteGrille'
import recipes from '@/app/data/recipes.json'

export default function Home() {
  return (
    <>
      <Header page='home' />
      <RecetteGrille recipes={recipes} />
    </>
  )
}
