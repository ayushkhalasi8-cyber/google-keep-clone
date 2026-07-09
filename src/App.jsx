// import React, { useState } from "react";
// import Header from "./components/Header";
// import NoteForm from "./components/NoteForm";
// import NotesList from "./components/NotesList";
// import "./App.css";

// function App() {
//   const [notes, setNotes] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [search, setSearch] = useState("");

//   const addNote = (title, description) => {
//     const newNote = {
//       id: Date.now(),
//       title,
//       description,
//     };

//     setNotes([newNote, ...notes]);
//   };

//   const deleteNote = (id) => {
//     const updated = notes.filter((note) => note.id !== id);
//     setNotes(updated);
//   };

//   const startEdit = (id) => {
//     setEditId(id);
//   };

//   const updateNote = (id, title, description) => {
//     const updated = notes.map((note) =>
//       note.id === id
//         ? { ...note, title, description }
//         : note
//     );

//     setNotes(updated);
//     setEditId(null);
//   };

//   const filteredNotes = notes.filter(
//     (note) =>
//       note.title.toLowerCase().includes(search.toLowerCase()) ||
//       note.description.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div>
//       <Header />

//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Search notes..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       <NoteForm
//         addNote={addNote}
//         notes={notes}
//         editId={editId}
//         updateNote={updateNote}
//       />

//       <NotesList
//         notes={filteredNotes}
//         deleteNote={deleteNote}
//         startEdit={startEdit}
//       />
//     </div>
//   );
// }

// export default App;

// const [formData, setFormData] = useState({
//   title: "",
//   description: "",
// });

// const startEdit = (note) => {
//   setEditId(note.id);

//   setFormData({
//     title: note.title,
//     description: note.description,
//   });
// };

import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NoteForm from "./components/NoteForm";
import NotesGrid from "./components/NotesGrid";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    color: "#ffffff",
    pinned: false,
  });

  const addNote = () => {
    if (
      !formData.title.trim() &&
      !formData.description.trim()
    ) {
      return;
    }

    
    

    const newNote = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleDateString(),
    };

    setNotes([newNote, ...notes]);

    setFormData({
      title: "",
      description: "",
      color: "#ffffff",
      pinned: false,
    });
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const editNote = (note) => {
    setEditId(note.id);

    setFormData({
      title: note.title,
      description: note.description,
      color: note.color,
      pinned: note.pinned,
    });
  };

  const updateNote = () => {
    const updated = notes.map((note) =>
      note.id === editId
        ? {
            ...note,
            ...formData,
          }
        : note
    );

    setNotes(updated);
    setEditId(null);

    setFormData({
      title: "",
      description: "",
      color: "#ffffff",
      pinned: false,
    });
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
            }
          : note
      )
    );
  };

  const filteredNotes = notes
    .filter(
      (note) =>
        note.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        note.description
          .toLowerCase()
          .includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div>
      <Header search={search} setSearch={setSearch} />

      <div className="main">
        <Sidebar />

        <div className="content">
          <NoteForm
            formData={formData}
            setFormData={setFormData}
            addNote={addNote}
            updateNote={updateNote}
            editId={editId}
          />

          <NotesGrid
            notes={filteredNotes}
            deleteNote={deleteNote}
            editNote={editNote}
            togglePin={togglePin}
          />
        </div>
      </div>
    </div>
  );
}

export default App;