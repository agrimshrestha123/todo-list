const NoteCard = ({ note, onDeleteNote, onEditNote }) => {
const formattedUpdatedAt= note.updatedAt ? new Date(note.updatedAt).toLocaleString() : 'No Update Date'

  return (
    <article className="note-card">
        <h2>{note.title}</h2>
        <p>{note.content}</p>
        <p className="note-meta">Last updated: {formattedUpdatedAt}</p>
        <button type="button" onClick={()=> onDeleteNote(note.id)}>
            Delete
        </button>
        <button type="button" onClick={()=> onEditNote(note)}>
            Edit
        </button>
    </article>
  )
}

export default NoteCard