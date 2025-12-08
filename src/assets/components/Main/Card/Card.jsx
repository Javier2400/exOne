import { useState } from "react";
import "./card.css";


const Card = ({ card, onDelete, onLike }) => {
  const [liked, setLiked] = useState(false);
  

  return (
    <li className="card">
      <div className="card__image-container">
        <img className="card__image" src={card.link} alt={card.name} />

        {/* Delete button (arriba a la derecha) */}
        <button
          aria-label="remove place"
          className="card__delete-btn"
          type="button"
          onClick={() => onDelete(card._id)}
        ></button>
      </div>

      <div className="card__description">
        <div className="card__text-container">
          <h2 className="card__title">{card.name}</h2>
          <p className="card__text">{card.description}</p>
        </div>

        {/* Like button */}
        <button
          aria-label="like place"
          className={`card__like-btn ${
            liked ? "card__like-btn--active" : ""
          }`}
          type="button"
          onClick={() => {
            setLiked(!liked);
            onLike(card._id, !liked);
          }}
        ></button>
      </div>

    </li>
  );
};

export default Card;
