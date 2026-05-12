import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Added this
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faShoppingCart, faTimes } from "@fortawesome/free-solid-svg-icons";
import LibraryLogo from "../assets/Library.svg";

const Nav = ({ cart }) => {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu--open", menuOpen);
    return () => document.body.classList.remove("menu--open");
  }, [menuOpen]);

  return (
    <nav>
      <div className="nav__container">
        <Link to="/">
          <img src={LibraryLogo} alt="Library Logo" className="logo" />
        </Link>
        <ul className="nav__links">
          <li className="nav__list">
            <Link to="/" className="nav__link">Home</Link>
          </li>
          <li className="nav__list">
            <Link to="/books" className="nav__link">Books</Link>
          </li>
          <li className="nav__icon">
            <Link to="/cart" className="nav__link">
              <FontAwesomeIcon icon={faShoppingCart} />
            </Link>
            <span className="cart__length">{cartCount}</span>
          </li>
        </ul>
        <button className="btn__menu" onClick={() => setMenuOpen(true)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
        <div className="menu__backdrop">
          <button className="btn__menu--close" onClick={() => setMenuOpen(false)}>
            <FontAwesomeIcon icon={faTimes} />
          </button>
          <ul className="menu__links">
            <li className="menu__list">
              <Link to="/" className="menu__link" onClick={() => setMenuOpen(false)}>Home</Link>
            </li>
            <li className="menu__list">
              <Link to="/books" className="menu__link" onClick={() => setMenuOpen(false)}>Books</Link>
            </li>
            <li className="menu__list">
              <Link to="/cart" className="menu__link" onClick={() => setMenuOpen(false)}>Cart</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
