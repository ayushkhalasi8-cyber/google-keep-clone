// import React from "react";

// function NoteCard({
//   note,
//   deleteNote,
//   startEdit,
// }) {
//   return (
//     <div className="note-card">
//       <h3>{note.title}</h3>

//       <p>{note.description}</p>

//       <div className="btns">
//         <button
//           className="edit"
//           onClick={() => startEdit(note)}
//         >
//           Edit
//         </button>

//         <button
//           className="delete"
//           onClick={() =>
//             deleteNote(note.id)
//           }
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// }

// export default NoteCard;
function NoteCard({
  note,
  deleteNote,
  editNote,
  togglePin,
}) {
  return (
    <div
      className="note-card"
      style={{
        background: note.color,
      }}
    >
      <div className="card-top">
        <h3>{note.title}</h3>

        <button
          onClick={() =>
            togglePin(note.id)
          }
        >
          {note.pinned
            ? "📌"
            : "📍"}
        </button>
      </div>

      <p>{note.description}</p>

      <small>{note.date}</small>

      <div className="actions">
        <button
          onClick={() =>
            editNote(note)
          }
        >
          
        </button>

        <button
          onClick={() =>
            deleteNote(note.id)
          }
        >
          
        </button>
      </div>
    </div>
  );
}

export default NoteCard;