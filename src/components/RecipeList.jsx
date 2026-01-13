import RecipeCard from "./RecipeCard"

const RecipeList = ({ recipes, onSelect, favorites, onToggleFavorite }) => {
  if (recipes.length === 0) {
    return <p className="text-muted-foreground">No recipes found.</p>
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {recipes.map(recipe => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onClick={() => onSelect(recipe)}
          isFavorite={favorites.includes(recipe.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}

export default RecipeList