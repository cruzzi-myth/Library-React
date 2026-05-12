import React from "react";
import { useParams, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";
import { books } from "../data";
import Price from "../Components/ui/Price";
import Book from "../Components/ui/Book";

const BookInfo = ({ books, addToCart }) => {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return <div className="row">Book not found.</div>;
  }

  return (
   <div id="books__body">
    <main id="books__main">
        <div className="books__container">
            <div className="row">
                <div className="book__selected--top">
                    <Link to="/books" className="book__link">
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </Link>
                    <Link to="/books" className="book__link">
                        <h2 className="book__selected--title--top">Books</h2>
                    </Link>
                </div>
                <div className="book__selected">
                    <figure className="book__selected--figure">
                        <img src={book.url} alt={book.title} className="book__selected--img" />
                    </figure>
                    <div className="book__selected--description">
                        <h2 className="book__selected--title">{book.title}</h2>
                        <div className="book__ratings book__selected--ratings">
                          {[...Array(Math.floor(book.rating))].map((_, i) => (
                            <FontAwesomeIcon key={i} icon={faStar} />
                          ))}
                          {book.rating % 1 >= 0.5 && <FontAwesomeIcon icon={faStarHalfAlt} />}
                          <span className="book__selected--rating">{book.rating}</span>
                        </div>
                        <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
                        <div className="book__summary">
                            <div className="book__summary--title">Summary</div>
                            <p className="book__summary--para">{book.description}</p>
                        </div>
                        <Link to="/cart">
                            <button className="btn btn__add-to-cart" onClick={() => addToCart(book)}>
                                Add to Cart
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        <div className="books__container">
            <div className="row">
                <div className="book__selected--top">
                    <h2 className="book__selected--title--top">Recommended Books</h2> </div>
                    <div className="books">
                {books.filter(book => book.rating >= 5 && book.id !== Number(id)).slice(0, 4).map(book => (
                    <Book book={book} key={book.id} />
                ))}
                </div>
            </div>
        </div>
    </main>
   </div>
  );
};

export default BookInfo;