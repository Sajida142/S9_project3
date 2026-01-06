import { Link } from "react-router-dom";
import "./styles.css";

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
