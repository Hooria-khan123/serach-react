import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)



// import React, { useState } from "react";
// import "./App.css"; 

// const App = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [users] = useState([
//      { id: 1, name: "Luna" },
//   { id: 2, name: "Zara" },
//   { id: 3, name: "Leo" },
//   { id: 4, name: "Nova" },
//   { id: 5, name: "Arya" },
//   { id: 6, name: "Kai" },
//   { id: 7, name: "Mila" },
//   { id: 8, name: "Rohan" },
//   { id: 9, name: "Ethan" },
//   { id: 10, name: "Sophie" },
//   ]);

//   const handleSearch = (e) => setSearchTerm(e.target.value);

//   const filteredUsers = users.filter((user) =>
//     user.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="container">
//       <h2 className="title">Search Users 🔍</h2>

//       <input
//         type="text"
//         placeholder="Type a name..."
//         value={searchTerm}
//         onChange={handleSearch}
//         className="searchInput"
//       />

//       <div className="userList">
//         {filteredUsers.length > 0 ? (
//           filteredUsers.map((user) => (
//             <p key={user.id} className="userName">
//               {user.name}
//             </p>
//           ))
//         ) : (
          // <p className="noUser">No user found 🥲</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default App;