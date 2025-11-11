import Card from "../Card/Card.jsx";

const CardContainer = (props) => {
    const { cards } = props;

    console.log("dentro de cards");
    console.log(cards);
    return (
        <div className="card-container">
        <ul className="card-container__list">
            {cards.map((card) => {
                <Card card={card} />;
            })}
        </ul>
        ;
        </div>
    );
};

export default CardContainer;
