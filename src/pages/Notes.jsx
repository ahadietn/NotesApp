import { useState, useEffect } from 'react';
import NoteCard from '../components/NoteCard';
import api from '../services/api';

function Notes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);

  // Load the user's notes when the page first opens
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newNote.title.trim() || !newNote.content.trim()) {
      alert("Please fill in both title and content");
      return;
    }

    try {
      await api.post('/notes', newNote);
      
      // Clear the form after successful submission
      setNewNote({ title: '', content: '' });
            fetchNotes();
    } catch (error) {
      alert('Failed to create note. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      fetchNotes(); // Refresh notes after deletion
    } catch (error) {
      alert('Failed to delete note');
    }
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', margin: '30px 0' }}>My Notes</h1>

      <div className="create-note">
        <h2>Create New Note</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              placeholder="Enter note title"
              required
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows="4"
              value={newNote.content}
              onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
              placeholder="Write your thoughts here..."
              style={{ width: '100%', resize: 'vertical' }}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Add Note
          </button>
        </form>
      </div>

      <h2 style={{ margin: '30px 0 20px' }}>
        Your Notes ({notes.length})
      </h2>

      {loading ? (
        <p>Loading your notes...</p>
      ) : notes.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>
          You don't have any notes yet. Create one above!
        </p>
      ) : (
        <div className="notes-container">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Notes;