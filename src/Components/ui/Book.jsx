import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import Price from "./Price";

const Book = ({ book }) => {
  const [img, setImg] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    image.src = book.url;
    image.onload = () => {
      if (!cancelled) {
        setTimeout(() => {
          if (!cancelled) setImg(image);
        }, 300);
      }
    };
    return () => {
      cancelled = true;
    };
  }, [book.url]);

  return (
    <div className="book">
      {img ? (
        <>
          <Link to={`/books/${book.id}`}>
            <figure className="book__img--wrapper">
              <img src={img.src} alt={book.title} className="book__img" />
            </figure>
          </Link>
          <div className="book__title">
            <Link to={`/books/${book.id}`} className="book__title--link">
              {book.title}
            </Link>
          </div>
          <div className="book__ratings">
            {[...Array(Math.floor(book.rating))].map((_, index) => (
              <FontAwesomeIcon key={index} icon={faStar} className="book__ratings--icon" />
            ))}
            {book.rating % 1 >= 0.5 && (
              <FontAwesomeIcon icon={faStarHalfAlt} className="book__ratings--icon" />
            )}
          </div>
          <Price originalPrice={book.originalPrice} salePrice={book.salePrice} />
        </>
      ) : (
        <>
          <div className="skeleton book__img--skeleton"></div>
          <div className="skeleton book__title--skeleton"></div>
          <div className="skeleton book__rating--skeleton"></div>
          <div className="skeleton book__price--skeleton"></div>
        </>
      )}
    </div>
  );
};

export default Book;
