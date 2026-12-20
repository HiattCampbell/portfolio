import React from 'react';
import { slide as Menu } from 'react-burger-menu';
import { Link } from 'react-router-dom';
import '../../styles/Nav.css';

export default function Nav() {
  return (
    <div>
      <nav className="nav-container">
        <Link className="nav-link logo" to="/" aria-label="Hiatt Campbell home">
          <img src={process.env.PUBLIC_URL + '/flower-nav.png'} alt="" width="32" height="44" />
        </Link>
        <div className="nav-links">
          <Link className="nav-link" to="/about">About</Link>
          <Link className="nav-link" to="/portfolio">Portfolio</Link>
          <Link className="nav-link" to="/contact">Contact</Link>
        </div>
        <div className="burger-container">
          <Menu right>
            <a className="nav-link" href="/about">About</a>
            <a className="nav-link" href="/portfolio">Portfolio</a>
            <a className="nav-link" href="/contact">Contact</a>
          </Menu>
        </div>
      </nav>
    </div>
  );
}
