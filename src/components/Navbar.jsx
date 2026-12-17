function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-logo">
        Biccas
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <a href="#" className="active">Home</a>
        <a href="#">Product</a>
        <a href="#">FAQ</a>
        <a href="#">Blog</a>
        <a href="#">About Us</a>
      </div>

      {/* Login and Signup */}
      <div className="nav-auth">
        <a href="#">Login</a>
        <button>Sign Up</button>
      </div>

    </nav>
  );
}

export default Navbar;