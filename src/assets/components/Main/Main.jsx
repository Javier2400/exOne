import Jumbotron from "./Jumbotron";
import Profile from "./Profile/Profile.jsx";
import CardContainer from "./CardContainer/CardContainer.jsx";
const Main = (props) => {
    const {cards} = props;
    return (
        <main className="Main">
            <section className="traveler">
                <Profile />
                <Jumbotron />
            </section>
            <section className="gallery">
                <CardContainer cards={cards} />
                </section> 
            </main>
    );
}

export default Main;