import { useState, useEffect } from 'react'
import '../styles/NotesList.css'

function NotesList() {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const handleAddNote = (e) => {
    e.preventDefault()
    if (!newNote.trim()) return

    const note = {
      id: Date.now(),
      text: newNote,
      createdAt: new Date().toISOString(),
      completed: false
    }

    setNotes([note, ...notes])
    setNewNote('')
  }

  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const handleToggleComplete = (id) => {
    setNotes(notes.map(note =>
      note.id === id ? { ...note, completed: !note.completed } : note
    ))
  }

  const handleStartEdit = (note) => {
    setEditingId(note.id)
    setEditText(note.text)
  }

  const handleSaveEdit = () => {
    if (!editText.trim()) return

    setNotes(notes.map(note =>
      note.id === editingId ? { ...note, text: editText } : note
    ))
    setEditingId(null)
    setEditText('')
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  return (
    <div className="notes-container">
      <div className="notes-header">
        <h3>📝 My Notes</h3>
        <span className="notes-count">{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
      </div>

      <form onSubmit={handleAddNote} className="add-note-form">
        <input
          type="text"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Add a new note..."
          className="note-input"
        />
        <button type="submit" className="btn-add">
          Add
        </button>
      </form>

      <div className="notes-list">
        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No notes yet. Add your first note above!</p>
          </div>
        ) : (
          notes.map(note => (
            <div key={note.id} className={`note-item ${note.completed ? 'completed' : ''}`}>
              {editingId === note.id ? (
                <div className="note-edit">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="note-edit-input"
                    autoFocus
                  />
                  <div className="note-edit-actions">
                    <button onClick={handleSaveEdit} className="btn-save">
                      Save
                    </button>
                    <button onClick={handleCancelEdit} className="btn-cancel">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="note-content">
                    <input
                      type="checkbox"
                      checked={note.completed}
                      onChange={() => handleToggleComplete(note.id)}
                      className="note-checkbox"
                    />
                    <div className="note-text-container">
                      <p className="note-text">{note.text}</p>
                      <span className="note-date">
                        {new Date(note.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="note-actions">
                    <button
                      onClick={() => handleStartEdit(note)}
                      className="btn-icon btn-edit"
                      title="Edit note"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="btn-icon btn-delete"
                      title="Delete note"
                    >
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default NotesList
