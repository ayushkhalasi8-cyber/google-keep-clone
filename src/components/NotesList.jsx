import React from "react";
import NoteCard from "./NoteCard";

function NotesList({
  notes,
  deleteNote,
  startEdit,
}) {
  if (notes.length === 0) {
    return (
      <h2 className="empty">
        No Notes Found
      </h2>
    );
  }

  return (
    <div className="notes-container">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          startEdit={startEdit}
        />
      ))}
    </div>
  );
}

export default NotesList;