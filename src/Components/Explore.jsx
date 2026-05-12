import React from 'react';
import { Link } from 'react-router-dom';

const Explore = () => {
  return (
    <section id="explore">
      <div className="container">
        <div className="row row__column">
          <h2>
            Explore Your Favorite <span className="purple">Books</span>
          </h2>
          <Link to="/books">
            <button className='btn'>View All Books</button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Explore;
