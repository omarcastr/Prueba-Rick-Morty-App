import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCharacters, setPage, setSearchName, setStatusFilter } from './features/charactersSlice';
import { toggleFavorite } from './features/favoritesSlice';
import CharacterCard from './components/CharacterCard';
import Modal from './components/Modal';

function App() {
  const dispatch = useDispatch();
  const [selectedChar, setSelectedChar] = useState(null);
  const [view, setView] = useState('all');

  const { items, status, page, info, searchName, statusFilter } = useSelector(state => state.characters);
  const favorites = useSelector(state => state.favorites) || [];

  // Sincronización: Filtramos favoritos localmente por el estado seleccionado
  const filteredFavorites = favorites.filter(fav => 
    !statusFilter || fav.status.toLowerCase() === statusFilter.toLowerCase()
  );

  useEffect(() => {
    dispatch(fetchCharacters({ page, name: searchName, status: statusFilter }));
  }, [page, searchName, statusFilter, dispatch]);

  const isFav = (id) => favorites.some(f => f.id === id);

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="logo">Rick & Morty Finder</h1>
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Buscar por nombre..." 
            value={searchName}
            onChange={(e) => dispatch(setSearchName(e.target.value))}
          />
        </div>

        <div className="filters-container">
          <div className="filter-buttons">
            {['', 'alive', 'dead', 'unknown'].map((s) => (
              <button
                key={s}
                className={statusFilter === s ? 'filter-btn active' : 'filter-btn'}
                onClick={() => dispatch(setStatusFilter(s))}
              >
                {s === '' ? 'Todos' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <nav className="nav">
          <button className={view === 'all' ? 'active' : ''} onClick={() => setView('all')}>
            Explorar
          </button>
          <button className={view === 'favs' ? 'active' : ''} onClick={() => setView('favs')}>
            Favoritos ({favorites.length})
          </button>
        </nav>
      </header>

      <main className="content">
        {status === 'loading' ? (
          <div className="loader-container">
            <div className="spinner"></div>
            <p className="loader-text">Saltando de dimensión...</p>
          </div>
        ) : (
          <>
            <div className="grid">
              {(view === 'all' ? items : filteredFavorites).map(char => (
                <CharacterCard 
                  key={char.id} 
                  character={char} 
                  isFavorite={isFav(char.id)}
                  onToggleFavorite={(c) => dispatch(toggleFavorite(c))}
                  onClick={setSelectedChar}
                  // CAMBIO AQUÍ: Enviamos la señal de la vista actual
                  isFavoritesView={view === 'favs'} 
                />
              ))}
            </div>

            {/* Mensajes de Estado Vacío Estilizados */}
            {((view === 'all' && items.length === 0) || (view === 'favs' && filteredFavorites.length === 0)) && (
              <div className="empty-state-container">
                <div className="empty-state-card">
                  <p className="empty-title">
                    {view === 'favs' 
                      ? `No hay favoritos con estado "${statusFilter.toUpperCase() || 'TODOS'}"` 
                      : "No encontramos personajes en esta realidad."}
                  </p>
                  <p className="empty-sub">Intenta cambiar los filtros de búsqueda.</p>
                </div>
              </div>
            )}

            {/* Paginación con Badge de Píldora */}
            {view === 'all' && info.pages > 1 && (
              <div className="pagination">
                <button disabled={page === 1} onClick={() => dispatch(setPage(page - 1))}>
                  Anterior
                </button>
                <div className="page-badge">
                  PÁGINA <span className="current">{page}</span> DE {info.pages}
                </div>
                <button disabled={!info.next} onClick={() => dispatch(setPage(page + 1))}>
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {selectedChar && <Modal character={selectedChar} onClose={() => setSelectedChar(null)} />}
    </div>
  );
}

export default App;