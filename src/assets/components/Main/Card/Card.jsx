import "./Card.css";
const Card = (props) => {
    const { card } = props;

    return (
    <li className="Card">
        <img className="card__image" src="" alt=""></img>
        <button
            aria-label="remove place"
            className="card__delete-btn"
            type="button"
        ></button>
        <div className="card__description">
            <h2 className="card__title">eto no se ve</h2>
            <button
                aria-label="like place"
                className="card__like-btn"
                type="button"
            ></button>
        </div>
    </li>
);
}


export default Card;
