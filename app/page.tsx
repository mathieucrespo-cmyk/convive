'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [date, setDate] = useState('');
  const [heure, setHeure] = useState('20:00');
  const [personnes, setPersonnes] = useState('2 personnes');
  const [arrondissement, setArrondissement] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      date: date || new Date().toISOString().split('T')[0],
      heure,
      personnes,
      arrondissement
    });
    router.push(`/resultats?${params.toString()}`);
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="logo">CONVIVE</h1>
        <p className="baseline">Dites-nous quand, nous vous dirons où</p>
      </header>

      <div className="search-card">
        <h2 className="search-title">Trouvez votre table disponible</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input 
              type="date" 
              className="form-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Heure</label>
            <select 
              className="form-select"
              value={heure}
              onChange={(e) => setHeure(e.target.value)}
            >
              <option>12:00</option>
              <option>12:30</option>
              <option>13:00</option>
              <option>13:30</option>
              <option>19:00</option>
              <option>19:30</option>
              <option>20:00</option>
              <option>20:30</option>
              <option>21:00</option>
              <option>21:30</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Nombre de convives</label>
            <select 
              className="form-select"
              value={personnes}
              onChange={(e) => setPersonnes(e.target.value)}
            >
              <option>1 personne</option>
              <option>2 personnes</option>
              <option>3 personnes</option>
              <option>4 personnes</option>
              <option>5 personnes</option>
              <option>6 personnes</option>
              <option>7 personnes</option>
              <option>8+ personnes</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Arrondissement (optionnel)</label>
            <select 
              className="form-select"
              value={arrondissement}
              onChange={(e) => setArrondissement(e.target.value)}
            >
              <option value="">Tous les arrondissements</option>
              <option>1er - Louvre</option>
              <option>2e - Bourse</option>
              <option>3e - Temple</option>
              <option>4e - Hôtel-de-Ville</option>
              <option>5e - Panthéon</option>
              <option>6e - Luxembourg</option>
              <option>7e - Palais-Bourbon</option>
              <option>8e - Élysée</option>
              <option>9e - Opéra</option>
              <option>10e - Entrepôt</option>
              <option>11e - Popincourt</option>
              <option>12e - Reuilly</option>
              <option>13e - Gobelins</option>
              <option>14e - Observatoire</option>
              <option>15e - Vaugirard</option>
              <option>16e - Passy</option>
              <option>17e - Batignolles</option>
              <option>18e - Butte-Montmartre</option>
              <option>19e - Buttes-Chaumont</option>
              <option>20e - Ménilmontant</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Voir les restaurants disponibles
          </button>
        </form>
      </div>

      <footer className="footer">
        Prototype MVP — Version de démonstration
      </footer>
    </div>
  );
}