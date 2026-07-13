import "./RecipeCard.css";

function RecipeCard({ recipe }) {
  return (
    <div className="card">
      <img src={recipe.image} alt={recipe.name} />

      <div className="card-content">
        <h2>{recipe.name}</h2>

        <p>
          <strong>Cooking Time:</strong> {recipe.time}
        </p>

        <p>
          <strong>Difficulty:</strong> {recipe.difficulty}
        </p>

        <h3>Ingredients</h3>

        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RecipeCard;