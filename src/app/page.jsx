import Accueil from './component/Accueil'
import recipes from '@/app/data/recipes.json'

export default function Home() {
  return <Accueil recipes={recipes} />
}
