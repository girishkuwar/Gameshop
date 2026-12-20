import React, { useEffect, useMemo, useState } from 'react';
import supabase from '../../config/supabaseclient';
import { Link } from 'react-router-dom';

const GameList = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchGames = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('games').select('*').order('id', { ascending: false });
    setGames(error ? [] : (data || []));
    setLoading(false);
  };

  useEffect(() => { fetchGames(); }, []);

  const deleteGame = async (game) => {
    if (!window.confirm(`Delete “${game.name}”? This cannot be undone.`)) return;
    const { error } = await supabase.from('games').delete().eq('id', game.id);
    if (error) {
      window.alert(error.message);
      return;
    }
    setGames((current) => current.filter((item) => item.id !== game.id));
  };

  const filteredGames = useMemo(() => {
    const term = search.trim().toLowerCase();
    return term ? games.filter((game) => (game.name || '').toLowerCase().includes(term)) : games;
  }, [games, search]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div><h1>Games</h1><p>{games.length} products in your catalog.</p></div>
        <Link className="admin-primary-button" to="/admin/addgame" style={{ display: 'grid', placeItems: 'center', textDecoration: 'none' }}>+ Add game</Link>
      </div>
      <div className="admin-form-field" style={{ maxWidth: 360, marginBottom: 16 }}>
        <input type="search" placeholder="Search games…" value={search} onChange={(event) => setSearch(event.target.value)} />
      </div>
      {loading ? <div className="admin-loading">Loading games…</div> : filteredGames.length ? (
        <div className="admin-games-grid">
          {filteredGames.map((game) => (
            <article className="admin-game-card" key={game.id}>
              <img className="admin-game-cover" src={game.imgurl || 'https://via.placeholder.com/400x300?text=No+Cover'} alt={game.name || 'Game cover'} />
              <div className="admin-game-card-body">
                <h3>{game.name}</h3>
                <p>Rs. {Number(game.price || 0).toLocaleString()}</p>
                <div className="admin-card-actions">
                  <Link to={`/admin/gamelist/updategame/${game.id}`}>Edit</Link>
                  <button className="danger" type="button" onClick={() => deleteGame(game)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : <div className="admin-empty admin-panel">No games found.</div>}
    </div>
  );
};

export default GameList;
