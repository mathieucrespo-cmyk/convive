'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function ResultatsContent() {
  const searchParams = useSearchParams();
  const date = searchParams.get('date') || '';
  const heure = searchParams.get('heure') || '20:00';
  const personnes = searchParams.get('personnes') || '2 personnes';
  const arrondissement = searchParams.get('arrondissement') || 'Tous les arrondissements';

  // Formater la date en français
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    return d.toLocaleDateString('fr-FR', options);
  };

  // Générer des horaires autour de l'heure choisie
  const generateTimeSlots = (baseTime: string) => {
    const [hours, minutes] = baseTime.split(':').map(Number);
    const slots = [];
    
    // Créneaux : -30min, heure exacte, +30min
    for (let offset = -30; offset <= 30; offset += 30) {
      let newMinutes = minutes + offset;
      let newHours = hours;
      
      if (newMinutes < 0) {
        newMinutes += 60;
        newHours -= 1;
      } else if (newMinutes >= 60) {
        newMinutes -= 60;
        newHours += 1;
      }
      
      if (newHours >= 12 && newHours < 23) {
        const timeStr = `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
        slots.push(timeStr);
      }
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots(heure);

  const restaurants = [
    {
      nom: "Le Baratin",
      type: "Bistrot",
      arrondissement: "20e",
      description: "Cuisine de marché inventive dans un cadre bistrot authentique"
    },
    {
      nom: "Septime",
      type: "Gastronomique",
      arrondissement: "11e",
      description: "Cuisine moderne et créative, produits de saison"
    },
    {
      nom: "Chez l'Ami Jean",
      type: "Basque",
      arrondissement: "7e",
      description: "Généreuse cuisine du Sud-Ouest, ambiance chaleureuse"
    },
    {
      nom: "Le Chateaubriand",
      type: "Contemporain",
      arrondissement: "11e",
      description: "Menu unique surprise, cuisine audacieuse"
    },
    {
      nom: "Frenchie",
      type: "Moderne",
      arrondissement: "2e",
      description: "Cuisine du marché franco-américaine, cadre intimiste"
    },
    {
      nom: "Le Comptoir du Relais",
      type: "Bistrot",
      arrondissement: "6e",
      description: "Bistrot parisien authentique, terroir et tradition"
    },
    {
      nom: "Clamato",
      type: "Fruits de mer",
      arrondissement: "11e",
      description: "Bar à fruits de mer et poissons, petites assiettes"
    },
    {
      nom: "Le Rigmarole",
      type: "Neo-bistrot",
      arrondissement: "11e",
      description: "Cuisine inventive franco-japonaise, cave naturelle"
    }
  ];

  // Assigner des créneaux horaires aléatoires
  const restaurantsAvecHoraires = restaurants.map((resto, index) => ({
    ...resto,
    disponibilite: timeSlots[index % timeSlots.length]
  }));

  return (
    <div className="container">
      <header className="header-results">
        <h1 className="logo-small">CONVIVE</h1>
        <p className="results-info">
          {restaurants.length} restaurants disponibles • {formatDate(date)} • {heure} • {personnes}
          {arrondissement && ` • ${arrondissement}`}
        </p>
      </header>

      <div className="results-grid">
        {restaurantsAvecHoraires.map((resto, index) => (
          <div key={index} className="restaurant-card">
            <div className="restaurant-header">
              <h3 className="restaurant-nom">{resto.nom}</h3>
              <span className="restaurant-arrondissement">{resto.arrondissement}</span>
            </div>
            <p className="restaurant-type">{resto.type}</p>
            <p className="restaurant-description">{resto.description}</p>
            <div className="restaurant-footer">
              <span className="restaurant-dispo">✓ Disponible à {resto.disponibilite}</span>
              <button className="btn-reserver">Réserver</button>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <a href="/" className="back-link">← Nouvelle recherche</a>
      </footer>
    </div>
  );
}

export default function Resultats() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ResultatsContent />
    </Suspense>
  );
}