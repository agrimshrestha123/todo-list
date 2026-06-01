import './App.css'
import NotesList from './components/NotesList'
import { useState, useEffect } from 'react'
import NoteForm from './components/NoteForm'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [editingNote, setEditingNote] = useState(null)
  const [notes, setNotes] = useState(()=>{
    const savedNotes=localStorage.getItem('notes')
    if(savedNotes){
      return JSON.parse(savedNotes)
    }
    return [
      
    {
      id: 1,
      title: 'First Note',
      content: 'This is the content of the first note.'
    },
    {
      id: 2,
      title: 'Second Note',
      content: 'This is the content of the second note.'
    },
    {
      id: 3,
      title: 'Third Note',
      content: 'This is the content of the third note.'
    }
  ]
    
  })
useEffect(()=>{
  localStorage.setItem('notes', JSON.stringify(notes))
}, [notes])
  function handleEditNote(note) {
    setEditingNote(note)
  }

  function handleDeleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id))
  }

  function handleCancelEdit() {
    setEditingNote(null)
  }

  function handleSaveNote(noteData) {
    const now=new Date().toISOString()

    if (editingNote) {
      setNotes(notes.map((note) => (
        note.id === editingNote.id
          ? { ...note, title: noteData.title, content: noteData.content, updatedAt: now }
          : note
      )))
      setEditingNote(null)
      return
    }
    const newNote = {
      id: Date.now(),
      title: noteData.title,
      content: noteData.content,
      createdAt: now,
      updatedAt: now
    }

    setNotes([...notes, newNote])
  }
const filteredNotes = notes.filter((note) =>{
  const searchText=searchTerm.trim().toLowerCase()
  const title=note.title.toLowerCase()
  const content =note.content.toLowerCase()
  return title.includes(searchText) || content.includes(searchText)
})
const sortedNotes = [...filteredNotes].sort((a, b) => {
  const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0
  const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0

  return bTime - aTime
})

  return (
    <main className="app">
      <h1>My Notes App</h1>
        <input
          type="search"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />  
      <NoteForm
        onSaveNote={handleSaveNote}
        onCancelEdit={handleCancelEdit}
        editingNote={editingNote}
        key={editingNote ? editingNote.id : 'new-note'}
      />
      {editingNote && <p>Editing: {editingNote.title}</p>}
      <NotesList
        isSearching={searchTerm.trim().length > 0}
        notes={sortedNotes}
        onDeleteNote={handleDeleteNote}
        onEditNote={handleEditNote}
      />
      <button type="button" onClick={() => setNotes([])}>
        clear notes
      </button>
    </main>
  )
}

export default App
