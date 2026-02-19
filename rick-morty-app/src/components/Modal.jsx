const Modal = ({ character, onClose }) => {
  if (!character) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>&times;</button>
        <img src={character.image} alt={character.name} style={{borderRadius: '15px', width: '100%'}} />
        <h2>{character.name}</h2>
        <div style={{textAlign: 'left', marginTop: '15px'}}>
          <p><strong>Status:</strong> {character.status === 'Alive' ? '🟢 Alive' : '🔴 Dead'}</p>
          <p><strong>Species:</strong> {character.species}</p>
          <p><strong>Origin:</strong> {character.origin.name}</p>
          <p><strong>Gender:</strong> {character.gender}</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;