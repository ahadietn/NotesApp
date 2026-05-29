import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Notes from './pages/Notes';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Check if the user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    if (token && username) {
      setIsLoggedIn(true);
      setUser({ username });
    }
  }, []);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="App">
      <Navbar 
        isLoggedIn={isLoggedIn} 
        user={user} 
        onLogout={handleLogout} 
      />

      <div className="container">
        {!isLoggedIn ? (
          // Decide which page to show based on URL
          window.location.pathname === '/signup' ? (
            <Signup />
          ) : (
            <Login onLogin={handleLogin} />
          )
        ) : (
          // Main notes page for logged in users
          <Notes />
        )}
      </div>
    </div>
  );
}

export default App;