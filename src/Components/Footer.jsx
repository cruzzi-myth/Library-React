import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Library.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row row__column">
        <Link to="/">
        <figure className="footer__logo">
            <img src={Logo} className="footer__logo--img" alt="" />

        </figure>
        </Link>
        <div className="footer__list">
          
            <Link to="/" className="footer__link">Home</Link>
            <span className="footer__link no-cursor">About</span>
            <Link to="/books" className="footer__link">Books</Link>
            <Link to="/cart" className="footer__link">Privacy Policy</Link>
          
        </div>
        <div className="footer__copyright">
          © 2026 Library. All rights reserved.
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
