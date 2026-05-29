function NoteCard({ note, onDelete }) {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      
      <div style={{ marginTop: '15px' }}>
        <button 
          className="btn btn-danger delete-btn"
          onClick={() => onDelete(note.id)}
        >
          Delete Note
        </button>
      </div>
    </div>
  );
}

export default NoteCard;