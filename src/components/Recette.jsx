export default function Recette({ setRecette }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const nom = e.target.nom.value;
    const ingredients = e.target.ingredients.value;

    localStorage.setItem(nom, JSON.stringify(ingredients));
    setRecette(Object.keys(localStorage).map((key) => ({
      nom: key,
      ingredients: JSON.parse(localStorage.getItem(key)),
    })));
  };

  return (
    <form onSubmit={handleSubmit} className="border rounded-xl p-6 mb-6">
      <h2 className="text-3xl mb-4">Ajouter une recette</h2>
      <div className="mb-3">
        <label htmlFor="nom" className="mb-1">Nom de la recette</label>
        <input id="nom" name="nom" type="text" placeholder="Nom de la recette"
          className="w-full border rounded-lg px-3 py-2" />
      </div>
      <div className="mb-4">
        <label htmlFor="ingredients" className="mb-1">Ingrédients</label>
        <input id="ingredients" name="ingredients" type="text" placeholder="Ingrédients"
          className="w-full border rounded-lg px-3 py-2" />
      </div>
      <input type="submit" value="Ajouter la recette"
        className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer" />
    </form>
  );
}
