import Header from "./assets/components/Header/Header";
import Footer from "./assets/components/Footer/Footer";
import { AppContext } from "./assets/components/Content/AppContext";
import { useState, useEffect } from "react";
import "./App.css";
import Main from "./assets/components/Main/Main";
import api from "./dataProvider/api";
import CardContainer from "./assets/components/Main/CardContainer/CardContainer";
import Profile from "./assets/components/Main/Profile/Profile";
import AddCardModal from "./assets/components/Main/modal/AddCardModal";

function App() {
  const [cards, setCards] = useState([]);
  const [companyName, setCompanyName] = useState("Nombre de Ejemplo");

  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);

  const openAddCardModal = () => setIsAddCardModalOpen(true);
  const closeAddCardModal = () => setIsAddCardModalOpen(false);

  const handleAddCard = async (data) => {
    const newCard = await api.createCard(data);
    setCards([...cards, newCard]);
  };

  const deleteCard = async (id) => {
    await api.deleteCard(id);
    setCards(cards.filter(c => c._id !== id));
  };

  const likeCard = async (id, isLiked) => {
    const action = isLiked ? "like" : "unlike";
    const updated = await api.likeCard(id, action);

    setCards(cards.map(c => 
      c._id === id ? updated : c
    ));
  };

  useEffect(() => {
    api.getAllCards().then(setCards);
  }, []);

  return (
    <AppContext.Provider value={{ companyName, setCompanyName }}>
      <div className="app">
        <div className="app__content">

          <Header />

          {/* MODAL */}
          <AddCardModal 
            isOpen={isAddCardModalOpen}
            onClose={closeAddCardModal}
            onAdd={handleAddCard}
          />

          <Main />

          {/* CONTENEDOR DE TARJETAS */}
          <CardContainer 
            cards={cards}
            deleteCard={deleteCard}
            likeCard={likeCard}
          />

          <Footer />
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default App;