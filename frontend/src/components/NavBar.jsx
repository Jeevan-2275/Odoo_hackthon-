import { NavLink } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => (
  <nav className="navbar glassmorphism">
    <div className="nav-container">
      <NavLink to="/" className="nav-logo">AssetFlow</NavLink>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>About</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Contact</NavLink>
      </div>
    </div>
  </nav>
);

export default NavBar;
