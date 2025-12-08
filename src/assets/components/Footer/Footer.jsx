import { useState } from "react";
import "./Footer.css";
import Copyright from "../Copyright/Copyright.jsx";

function Footer({setX1, x1}) {
    let nombre = "tambiene s una variable";
    return (  
        <>
        <footer>
            <h1>component de react: {x1}</h1>
            <h1>el nombre: {nombre}</h1>
                actualizar estado
        </footer>
        <Copyright/>
        </>
    );
}

export default Footer;