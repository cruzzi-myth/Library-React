import React from "react";
import Book from "./ui/Book";
import { books as allBooks } from "../data";

const Books = () => {
    const [books, setBooks] = React.useState(allBooks);

    function filterBooks(e) {
        const value = e.target.value;
        let sortedBooks = [...books];

        if (value === "LOW_TO_HIGH") {
            sortedBooks.sort((a, b) => (a.salePrice || a.originalPrice) - (b.salePrice || b.originalPrice));
        } else if (value === "HIGH_TO_LOW") {
            sortedBooks.sort((a, b) => (b.salePrice || b.originalPrice) - (a.salePrice || a.originalPrice));
        } else if (value === "RATING") {
            sortedBooks.sort((a, b) => b.rating - a.rating);
        }

        setBooks(sortedBooks);
    }
  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">
                  All <span className="purple">Books</span>
                </h2>
                <select id="filter" defaultValue="DEFAULT" onChange={filterBooks}>
                  <option value="DEFAULT" disabled>Sort</option>
                  <option value="LOW_TO_HIGH">Price: Low to High</option>
                  <option value="HIGH_TO_LOW">Price: High to Low</option>
                  <option value="RATING">Rating</option>
                </select>
              </div>
              <div className="books">
                {books.map((book) => (
                  <Book key={book.id} book={book} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Books;


