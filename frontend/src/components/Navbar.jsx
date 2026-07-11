import { Link, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import { useEffect, useState } from "react";

function Navbar() {
  const auth = getAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <span className="logo-blue">Trade</span>
        <span className="logo-white">Scope</span>
        <span className="logo-ai">AI</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/assistant">AI Assistant</Link></li>
        <li><Link to="/news">Trade News</Link></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><Link to="/buyers">Buyer Finder</Link></li>
        <li><Link to="/intelligence">Intelligence</Link></li>
        <li>
  <Link to="/map">Trade Map</Link>
</li>
      </ul>

      <div className="nav-buttons">

        {user ? (
          <>
            <span
              style={{
                color: "#fff",
                marginRight: "15px",
                fontSize: "14px",
              }}
            >
              👤 {user.email}
            </span>

            <button
              className="login-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/signup" className="signup-btn">
              Start Free
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar; 