const RecipeDetails = ({ recipe, onClose, isFavorite, onToggleFavorite }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-gray-900">{recipe.title}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(recipe.id)}
              className="p-2 hover:scale-110 transition"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite ? (
                <span className="text-3xl">❤️</span>
              ) : (
                <span className="text-3xl">🤍</span>
              )}
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-3xl leading-none font-light"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-64 object-cover rounded-md mb-4"
          />

          <p className="mb-2 text-gray-700"><strong>Servings:</strong> {recipe.servings}</p>
          <p className="mb-4 text-gray-700"><strong>Cooking Time:</strong> {recipe.cookingTime} mins</p>

          <div className="mb-4">
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Ingredients</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-2 text-gray-900">Instructions</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              {recipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetails