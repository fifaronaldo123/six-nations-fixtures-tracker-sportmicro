import React from 'react';
import { fetchSeasons } from './api/SportmicroClient';
import './App.css';

const App: React.FC = () => {
  const [seasons, setSeasons] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loadSeasons = async () => {
      try {
        const data = await fetchSeasons();
        setSeasons(data);
      } catch (err) {
        setError('Failed to fetch seasons data.');
      } finally {
        setLoading(false);
      }
    };

    loadSeasons();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="App">
      <h1>Six Nations Fixtures Tracker</h1>
      <h2>Seasons</h2>
      <ul>
        {seasons.map((season: any) => (
          <li key={season.id}>{season.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
