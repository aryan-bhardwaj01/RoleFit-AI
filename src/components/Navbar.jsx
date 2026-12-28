
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <span className="logo-icon">R</span>
        <span>RoleFit AI</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
      </div>

      <button className="nav-button">
        Get Started
      </button>
    </nav>
  )
}

export default Navbar
