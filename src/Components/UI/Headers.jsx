import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';

const Headers = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <header>
      <div className='container'>
        <div className='grid navbar-grid'>
          <div className='logo'>
            <NavLink to="/" onClick={() => setShowMenu(false)}>
              <h1>Worldscopedia</h1>
            </NavLink>
          </div>
          
          <nav className={showMenu ? "menu-mobile" : "menu-web"}>
            <ul>
              <li><NavLink to="/" onClick={() => setShowMenu(false)}>Home</NavLink></li>
              <li><NavLink to="/about" onClick={() => setShowMenu(false)}>About</NavLink></li>
              <li><NavLink to="/country" onClick={() => setShowMenu(false)}>Country</NavLink></li>
              <li><NavLink to="/facts" onClick={() => setShowMenu(false)}>Facts</NavLink></li>
              <li><NavLink to="/contact" onClick={() => setShowMenu(false)}>Contact</NavLink></li>
            </ul>
          </nav>

          <div className="ham-menu">
            <button 
              className={`hamburger ${showMenu ? "open" : ""}`} 
              onClick={toggleMenu} 
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Headers;