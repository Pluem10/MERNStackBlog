// src/components/Card.jsx
import React from "react";

const Card = ({ title, description, imgUrl, buttonText }) => {
  return (
    <div className="card w-full max-w-sm bg-base-100 shadow-md">
      <figure>
        <img src={imgUrl} alt={title} className="w-full h-48 object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary btn-sm">{buttonText}</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
