import './CardContainer.css'
import Card from '../Card/Card';

function CardContainer({ cards = [], deleteCard, likeCard }) {

    return (
        <>
            <section className="card-container">
                <ul className="card-container__list">
                    {cards.map((card) => (
                        <Card 
                            key={card._id || card.id}
                            card={card}
                            onDelete={deleteCard}
                            onLike={likeCard}
                        />
                    ))}
                </ul>
            </section>
        </>
    );
}

export default CardContainer;
