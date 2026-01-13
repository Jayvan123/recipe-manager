const RecipeCard = ({ recipe, onClick, isFavorite, onToggleFavorite }) => {
  return (
    <div className="bg-card rounded-lg shadow-md overflow-hidden relative">
      <button
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorite(recipe.id)
        }}
        className="absolute top-2 right-2 z-10 bg-white rounded-full p-2 shadow-md hover:scale-110 transition"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? (
          <span className="text-2xl">❤️</span>
        ) : (
          <span className="text-2xl">🤍</span>
        )}
      </button>
      
      <div
        className="cursor-pointer hover:shadow-lg transition"
        onClick={onClick}
      >
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-40 w-full object-cover"
        />

        <div className="p-4">
          <h3 className="text-lg font-semibold">{recipe.title}</h3>
          <p className="text-sm text-muted-foreground">
            ⏱ {recipe.cookingTime} mins
          </p>
        </div>
      </div>
    </div>
  )
}

export default RecipeCard