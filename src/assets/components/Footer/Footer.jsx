import { useState } from "react";
import "./Footer.css";
import Copyright from "../../Copyright";
//import "./Footer.css";

function Footer({setX1, x1}) {
    let nombre = "tambiene s una variable";
    //x1 = "otro valor" //esto seria error porque seria una constante
    
    //x1 es una variable de estado

    return (  
        <>
        <footer>
            <h1>component de react: {x1}</h1>
            <h1>el nombre: {nombre}</h1>
            <button
                onClick={() => {
                    setX1("el nuevo valor");
                    nombre = "adababa";
                    }}
            >
                actualizar estado
        </button>
        </footer>
        <Copyright/>
        </>
    );
}

export default Footer;