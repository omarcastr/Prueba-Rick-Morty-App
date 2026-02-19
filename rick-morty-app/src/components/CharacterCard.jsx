import { Heart, Trash2 } from 'lucide-react';

const CharacterCard = ({ character, isFavorite, onToggleFavorite, onClick, isFavoritesView }) => {
  return (
    <div className="card">
      <img 
        src={character.image} 
        alt={character.name} 
        onClick={() => onClick(character)} 
        style={{ cursor: 'pointer' }}
      />
      <div className="info">
        <h3>{character.name}</h3>
        
        <button 
          className="action-btn" 
          onClick={() => onToggleFavorite(character)}
          style={{ border: 'none', background: 'none', cursor: 'pointer' }}
        >
          {
            
          }
          {isFavoritesView ? (
            <Trash2 color="#ff4d4d" size={24} />
          ) : (
            <Heart 
              fill={isFavorite ? "#ff4d4d" : "none"} 
              color={isFavorite ? "#ff4d4d" : "#ccc"} 
              size={24}
            />
          )}
        </button>
      </div>
    </div>
  );
};

export default CharacterCard;