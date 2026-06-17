export default function ListeRecettes({ recettes, supprimerRecette, envoyerRecette }) {
  return (
    <div className="flex flex-col gap-3">
      {recettes.map((recette) => (
        <div key={recette.nom} className="border rounded p-4">
          <h2 className="text-xl">{recette.nom}</h2>
          <p className="mb-3">Ingrédients : {recette.ingredients}</p>
          <div className="flex gap-2">
            <button onClick={() => supprimerRecette(recette.nom)}
              className="bg-red-500 text-white px-3 py-2 rounded-lg">
              Supprimer
            </button>
            <button onClick={() => envoyerRecette(recette.nom, recette.ingredients)}
              className="bg-green-500 text-white px-3 py-2 rounded-lg">
              Envoyer en cuisine
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
