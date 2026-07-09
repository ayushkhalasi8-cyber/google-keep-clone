import NoteCard from "./NoteCard";

function NotesGrid({
  notes,
  deleteNote,
  editNote,
  togglePin,
}) {
  if (!notes.length) {
    return (
      <h2 className="empty">
        No Notes Yet
      </h2>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
          togglePin={togglePin}
        />
      ))}
    </div>
  );
}

export default NotesGrid;