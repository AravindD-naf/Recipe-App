import React, { useEffect, useState } from "react";
import "./App.css";
function App() {
 const [recipes, setRecipes] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 useEffect(() => {
   fetch("https://dummyjson.com/recipes")
     .then((res) => {
       if (!res.ok) {
         throw new Error("Failed to fetch data");
       }
       return res.json();
     })
     .then((data) => {
       setRecipes(data.recipes);
       setLoading(false);
     })
     .catch((err) => {
       setError("Something went wrong while fetching recipes.");
       setLoading(false);
     });
 }, []);
 if (loading) {
   return <div className="loader">Loading recipes...</div>;
 }
 if (error) {
   return <div className="error">{error}</div>;
 }
 return (
<div className="container">
<h1>Recipe List</h1>
<div className="grid">
       {recipes.map((recipe) => (
<div key={recipe.id} className="card">
<h2>{recipe.name}</h2>
<p><strong>Cuisine:</strong> {recipe.cuisine}</p>
<p><strong>Rating:</strong> {recipe.rating}</p>
<p><strong>Cooking Time:</strong> {recipe.cookTimeMinutes} mins</p>
</div>
       ))}
</div>
</div>
 );
}
export default App;