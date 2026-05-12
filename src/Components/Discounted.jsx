import React from 'react';
import Book from './ui/Book';
import { books } from '../data';

const Discounted = () => {
  const discountedBooks = books.filter((book) => book.salePrice && book.salePrice > 0);

  return (
    <section id="discounted">
      <div className="container">
        <div className="row">
          <h2 className="section__title">
            Discounted <span className="purple">Books</span>
          </h2>
          <div className="books">
            {discountedBooks.map((book) => (
              <Book key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Discounted;