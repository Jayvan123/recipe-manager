import { useState } from "react"
import recipesData from "./constants/recipes.json"
import RecipeList from "./components/RecipeList"
import RecipeDetails from "./components/RecipeDetails"
import SearchBar from "./components/SearchBar"

function App() {
  const [recipes] = useState(recipesData.recipes || [])
  const [search, setSearch] = useState("")
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [favorites, setFavorites] = useState([])
  const [activeTab, setActiveTab] = useState("all") // "all" or "favorites"

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => 
      prev.includes(recipeId)
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(search.toLowerCase()) ||
    recipe.ingredients.some(ing =>
      ing.toLowerCase().includes(search.toLowerCase())
    )
  )

  const displayRecipes = activeTab === "favorites"
    ? filteredRecipes.filter(recipe => favorites.includes(recipe.id))
    : filteredRecipes

  return (
    <div className="min-h-screen bg-background p-6">
      <h1 className="text-3xl font-bold mb-4">🍽️ Recipe Manager</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setActiveTab("all")}
          className={`pb-2 px-4 font-semibold transition ${
            activeTab === "all"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          All Recipes ({recipes.length})
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`pb-2 px-4 font-semibold transition flex items-center gap-2 ${
            activeTab === "favorites"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span>❤️</span> Favorites ({favorites.length})
        </button>
      </div>

      <RecipeList
        recipes={displayRecipes}
        onSelect={setSelectedRecipe}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />

      {selectedRecipe && (
        <RecipeDetails
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
          isFavorite={favorites.includes(selectedRecipe.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  )
}

export default App