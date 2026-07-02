import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">InternMS</div>


      <div className="nav-buttons">
        <span className="login">Login</span>
        <button>Register</button>
      </div>
    </nav>
  );
}

export default Navbar;