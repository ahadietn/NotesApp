import { useEffect } from 'react'

function Navbar({ isLoggedIn, user, onLogout }) {

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="logo">NotesApp</div>
        
        {isLoggedIn && (
          <div className="nav-links">
            <span>Welcome, <strong>{user?.username}</strong></span>
            <button className="btn btn-danger" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar