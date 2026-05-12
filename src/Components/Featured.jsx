import React from "react";
import Book from "./ui/Book";
import { books } from "../data";

const Featured = () => {
  const featuredBooks = books.filter((book) => book.rating >= 4.5).slice(0, 4);

  return (
    <section id="featured">
      <div className="container">
        <div className="row">
          <h2 className="section__title">Featured <span className="purple">Books</span></h2>
          <p className="section__text">Top-rated books with 4.5 stars or higher.</p>
          <div className="featured__wrapper books">
            {featuredBooks.map((book) => (
              <Book key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;