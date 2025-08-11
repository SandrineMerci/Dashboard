// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { ThemeProvider } from './context/ThemeContext';
// import { UserProvider } from './context/UserContext';
// import { ProductProvider } from './context/ProductContext';
// import { LoginUserProvider } from './context/LoginUserContext';
// import Dashboard from './pages/Dashboard';

// function App() {
//   return (
//     <ThemeProvider>
//       <LoginUserProvider>
//         <UserProvider>
//           <ProductProvider>
//             <Router>
//               <Routes>
//                 <Route path="/*" element={<Dashboard />} />
//               </Routes>
//             </Router>
//           </ProductProvider>
//         </UserProvider>
//       </LoginUserProvider>
//     </ThemeProvider>
//   );
// }

// export default App;
// App.jsx
// import React from 'react';
// import { UserProvider } from './context/UserContext';
// import { LoginUserProvider } from './context/LoginUserContext';
// import Login from './pages/Login';

// function App() {
//   return (
//     <UserProvider>
//       <LoginUserProvider>
//         <Login />
//       </LoginUserProvider>
//     </UserProvider>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { LoginUserProvider } from './context/LoginUserContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { ThemeProvider } from './context/ThemeContext';
import { ProductProvider } from './context/ProductContext';
import Users from './pages/Users';
import Products from './pages/Products';
import Assignments from './pages/Assignments';
import Categories from './pages/Categories';

function App() {
  return (
    <ThemeProvider>
    <UserProvider>
      <ProductProvider>
      <LoginUserProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<Users/>}/>
            <Route path="/products" element={<Products/>}/>
            <Route path="/assignments" element={<Assignments/>}/>
            <Route path="/categories" element={<Categories/>}/>
          </Routes>
        </Router>
      </LoginUserProvider>
      </ProductProvider>
    </UserProvider>
    </ThemeProvider>
  );
}

export default App;

