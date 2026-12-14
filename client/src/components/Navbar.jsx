function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container">
        <span className="navbar-brand fw-bold">InternTrack</span>
        {user && (
          <div className="d-flex align-items-center gap-3">
            <span className="text-light small">Hi, {user.name}</span>
            <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
