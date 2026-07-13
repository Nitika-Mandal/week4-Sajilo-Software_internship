import "./App.css";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";

function App() {
  return (
    <div className="container">
      <h1>Recipe Card App</h1>

      <div className="recipe-container">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;