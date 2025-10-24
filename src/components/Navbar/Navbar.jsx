import React, { useState } from "react";
import "./Navbar.scss";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
  const menuItems = ["Home", "Clean", "Services", "Projects", "About", "Contact"];

  return (
    <header>
        <div className="navbar">
            <img src="/public/mainLogo.png" alt="mainLogo" style={{width: '60px', height: '25px'}} />
            <div className={`navbar-list ${menuOpen ? "show" : ""}`}>
                {menuItems.map((elem, index) => (
                    <h4 key={index} className="navbar-text">
                    {elem}
                    </h4>
                ))}
            </div>
            <img src="/public/burgerMenu.png" alt="mainLogo" style={{width: '20px', height: '15px'}} onClick={() => setMenuOpen((prev) => !prev)} />
        </div>
    </header>
  );
};

export default Navbar;