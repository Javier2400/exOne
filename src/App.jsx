import Header from "./assets/components/Header/Header";
import Myname from "./assets/components/Main/Main";
import Footer from "./assets/components/Footer/Footer";
import Background from "./assets/components/Background/Background";
import { AppContext } from "./assets/components/Content/AppContext";
import { useState } from "react";
import "./App.css";
import Main from "./assets/components/Main/Main";
import api from "./dataProvider/api";
import { useEffect } from "react";
import cors from 'cors';
import axios from 'axios';

function App() {

  const [cards, setCards] = useState([]);


  useEffect(() => {
    (async () => {
      await api.getAllCards().then((data) =>{
        setCards(data);
      }).catch((error) => {
        console.log("error catching error" + error); 
      });
    })();
  }, []);



  const [companyName, setCompanyName] = useState("Nombre de Ejemplo");

  console.log(cards);
  return (
    <AppContext.Provider value={{ companyName, setCompanyName }}>
      <div className="app">
        <div className="app__content">
        <Header />
        <Main />
        <Footer />
        </div>
      </div>
    </AppContext.Provider>
  );
}

export default App;
