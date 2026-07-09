// function Footer() {
//   return (
//     <footer className="bg-white border-t mt-10 py-4">
//       <div className="max-w-6xl mx-auto flex justify-between items-center">
//         <div>
//           <h2 className="font-bold">
//             Google Keep Clone
//           </h2>

//           <p className="text-sm text-gray-500">
//             © 2026 All Rights Reserved
//           </p>
//         </div>

//         <button
//           className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
//         >
//           Logout
//         </button>
//       </div>
//     </footer>
//   );
// }

// export default Footer;

function Footer() {
  return (
    <footer className="bg-white border-t py-4 mt-auto">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
        <div>
          <h2 className="font-bold text-lg">
            Google Keep Clone
          </h2>

          <p className="text-sm text-gray-500">
            © 2026 All Rights Reserved
          </p>
        </div>

        <button className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg">
          Logout
        </button>
      </div>
    </footer>
  );
}

export default Footer;