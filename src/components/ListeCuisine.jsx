export default function ListeCuisine({ cuisine, tempsEcoule, validerRecette }) {
  return (
    <div>
      <h2 className="text-3xl mb-4">Commandes en cuisine</h2>
      <div className="flex flex-col gap-3">
        {cuisine.map((recette, index) => (
          <div key={index} className="border rounded-xl p-4">
            <h3 className="text-xl">{recette.nom}</h3>
            <p>Ingrédients : {recette.ingredients}</p>
            <p>Sauce : {recette.sauce}</p>
            <p>Temps depuis commande : {tempsEcoule[index]}</p>
            <button onClick={() => validerRecette(recette.envoyeA)}
              className="mt-3 bg-green-500 px-3 py-2 rounded-lg text-white">
              Valider
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
