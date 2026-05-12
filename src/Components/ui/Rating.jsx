import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";

const Rating = ({ rating }) => {
  return (
    <div className="book__ratings">
      {[...Array(Math.floor(rating))].map((_, index) => (
        <FontAwesomeIcon key={index} icon={faStar} className="book__ratings--icon" />
      ))}
      {rating % 1 >= 0.5 && (
        <FontAwesomeIcon icon={faStarHalfAlt} className="book__ratings--icon" />
      )}
    </div>
  );
};

export default Rating;