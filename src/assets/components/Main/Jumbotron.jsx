import { useContext } from "react";
import { AppContext } from "../Content/AppContext";
import "./Jumbotron.css";

function Jumbotron({texto}) {
    const {c1, setB1} = useContext(AppContext);
    return ( 
        <>
            <p>Jumbotron</p>
            <h1>{texto}</h1>
            <h1 className="jumbotron__title jumbotron__title--purple">{c1}</h1>
        </>
    );
}

export default Jumbotron;