// import React from "react";

// function Header() {
//   return (
//     <header className="header">
//       <h2>📝 Google Keep Clone</h2>
//     </header>
//   );
// }

// export default Header;

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <h2>💡Google Keep Clone</h2>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />
    </header>
  );
}

export default Header;