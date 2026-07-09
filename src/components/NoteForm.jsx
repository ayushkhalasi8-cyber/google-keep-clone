

const colors = [
  "#ffffff",
  "#f28b82",
  "#fbbc04",
  "#ccff90",
  "#a7ffeb",
  "#d7aefb",
];

function NoteForm({
  formData,
  setFormData,
  addNote,
  updateNote,
  editId,
}) {
  return (
    <div className="note-form">
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) =>
          setFormData({
            ...formData,
            title: e.target.value,
          })
        }
      />

      <textarea
        placeholder="Take a note..."
        value={formData.description}
        onChange={(e) =>
          setFormData({
            ...formData,
            description: e.target.value,
          })
        }
      />

      <p>
        {formData.description.length}
        /500
      </p>

      <div className="colors">
        {colors.map((color) => (
          <span
            key={color}
            style={{
              background: color,
            }}
            className="color"
            onClick={() =>
              setFormData({
                ...formData,
                color,
              })
            }
          />
        ))}
      </div>

      <button
        onClick={
          editId ? updateNote : addNote 
        }
      >
        {editId
          ? "Update Note"
          : "Add Note"
          }

          
      </button>
    </div>
  );
}

export default NoteForm;


// const colors = [
//   "#ffffff",
//   "#f28b82",
//   "#fbbc04",
//   "#ccff90",
//   "#a7ffeb",
//   "#d7aefb",
// ];

// function NoteForm({
//   formData,
//   setFormData,
//   addNote,
//   updateNote,
//   editId,
// }) {
//   return (
//     <div
//       className="max-w-4xl mx-auto mt-8 bg-white rounded-3xl shadow-2xl p-8 border border-gray-200"
//       style={{ backgroundColor: formData.color }}
//     >
//       {/* Title */}
//       <div className="mb-5">
//         <label className="block text-gray-700 font-semibold mb-2">
//           Title
//         </label>

//         <input
//           type="text"
//           maxLength={50}
//           placeholder="Enter note title..."
//           value={formData.title}
//           onChange={(e) =>
//             setFormData({
//               ...formData,
//               title: e.target.value,
//             })
//           }
//           className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-400"
//         />
//       </div>

//       {/* Description */}
//       <div className="mb-5">
//         <label className="block text-gray-700 font-semibold mb-2">
//           Description
//         </label>

//         <textarea
//           rows="6"
//           maxLength={500}
//           placeholder="Write your note..."
//           value={formData.description}
//           onChange={(e) =>
//             setFormData({
//               ...formData,
//               description: e.target.value,
//             })
//           }
//           className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-yellow-400"
//         ></textarea>
//       </div>

//       {/* Counter */}
//       <div className="flex justify-between items-center mb-5">
//         <p className="text-gray-500">
//           {formData.description.length}/500 Characters
//         </p>

//         <div className="flex gap-3">
//           {colors.map((color) => (
//             <button
//               key={color}
//               onClick={() =>
//                 setFormData({
//                   ...formData,
//                   color,
//                 })
//               }
//               style={{
//                 backgroundColor: color,
//               }}
//               className={`w-9 h-9 rounded-full border-2 transition hover:scale-110 ${
//                 formData.color === color
//                   ? "border-black scale-110"
//                   : "border-gray-300"
//               }`}
//             ></button>
//           ))}
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="flex flex-wrap justify-end gap-3">

//         <button
//           className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg"
//         >
//           ❤️ Favorite
//         </button>

//         <button
//           className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg"
//         >
//           📦 Archive
//         </button>

//         <button
//           className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
//         >
//           🗑 Delete
//         </button>

//         <button
//           onClick={editId ? updateNote : addNote}
//           className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg"
//         >
//           {editId ? "Update Note" : "➕ Add Note"}
//         </button>

//       </div>
//     </div>
//   );
// }

// export default NoteForm;