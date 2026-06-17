import { useState, useEffect } from 'react';
import Recette from './components/Recette';
import ListeRecettes from './components/ListeRecettes';
import ListeCuisine from './components/ListeCuisine';

// Doc https://timeapi.io/swagger/index.html?urls.primaryName=V0.99
// API https://timeapi.io/api/time/current/zone?timeZone=Europe%2Famsterdam

function App() {
  const [cuisine, setCuisine] = useState([]);
  const [recettes, setRecette] = useState(Object.keys(localStorage).map((key) => ({
    nom: key,
    ingredients: JSON.parse(localStorage.getItem(key)),
  })));
  const [tempsEcoule, setTempsEcoule] = useState([]);
  
  const validerRecette = (envoyeA) => {
    setCuisine(cuisine.filter((recette) => recette.envoyeA !== envoyeA));
  };
  useEffect(() => {
    if (cuisine.length === 0) 
      return

    const interval = setInterval(() => {
      setTempsEcoule(cuisine.map((r) => {
        const secondes = Math.floor((Date.now() - r.envoyeA) / 1000);
        const mm = String(Math.floor(secondes / 60)).padStart(2, '0');
        const ss = String(secondes % 60).padStart(2, '0');
        return `${mm}:${ss}`;
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, [cuisine]);

  const supprimerRecette = (nom) => {
    localStorage.removeItem(nom);
    setRecette(recettes.filter((recette) => recette.nom !== nom));
    setCuisine(cuisine.filter((recette) => recette.nom !== nom));
  };

  async function envoyerRecette(nom, ingredients, sauce) {
    const URL = 'https://timeapi.io/api/time/current/zone?timeZone=Europe%2Famsterdam';
    try {
      const reponse = await fetch(URL);
      if (!reponse.ok) {
        throw new Error(`Reponse de status : ${reponse.status}`);
      }
      const resultat = await reponse.json();
      const heureAPI = `${resultat.hour}:${resultat.minute}:${resultat.seconds}`;
      sauce = String(prompt('Entrez le nom de la sauce :'));
      const recette = {
        nom: nom,
        ingredients: ingredients,
        heure: heureAPI,
        envoyeA: Date.now(),
        sauce: sauce,
      };
      setCuisine([...cuisine, recette]);
    } catch (error) {
      console.error("Erreur lors de l'envoi de la recette :", error);
    }
  }
  return (
    <div className="min-h-screen bg-white p-8 flex gap-8">
      <div className="flex-1">
        <Recette setRecette={setRecette} />
        <ListeRecettes recettes={recettes} supprimerRecette={supprimerRecette} envoyerRecette={envoyerRecette} />
      </div>
      <div className="flex-1">
        <ListeCuisine cuisine={cuisine} tempsEcoule={tempsEcoule} validerRecette={validerRecette} />
      </div>
    </div>
  )
}

export default App
