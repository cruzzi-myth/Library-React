import React from 'react';
import UndrawBooks from '../assets/Undraw_Books.svg';
const Landing = () => {
  return (
    <section id="Landing">
<header>
<div className="header__container">
<div className="header__description">
      <h1>Australia's Most Awarded Online Library Platform</h1>
      <h2>Find your <span className='purple'>dream book </span> today!</h2>
      <a href="#featured">
        <button className="btn">Browse Books</button>
      </a>
    </div>
    <figure className='header__img--wrapper'>
        <img src={UndrawBooks} alt="Books Illustration" />
    </figure>
    </div>
    </header>
    </section>
  );
}

export default Landing;