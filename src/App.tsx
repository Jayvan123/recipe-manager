import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Recipes from '../src/constants/recipes.json'

function App() {
  const [recipes, setRecipes] = useState(Recipes?.recipes ?? []);
  const [search, setSearch] = useState('');

  // console.log(Recipes)

  console.log(recipes)
  console.log(search);

  useEffect(() => {
    if(search){
      setRecipes(recipes.filter(recipe => recipe.title === search)) 
    }
    else {
      setRecipes(Recipes?.recipes ?? [])
    }
    
  },[search])

  return (
    <div>
      <input type="search" onChange={(e) => setSearch(e.target.value)} className="border p-1" />
      {
       recipes?.map(
        recipe => {
        return(
          <p>{recipe.title}</p>
        )
      })}
     
    </div>

  )
}

export default App