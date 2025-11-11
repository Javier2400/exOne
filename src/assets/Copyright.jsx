import { useContext } from "react";
import { useState } from "react";
import { AppContext } from "./components/Content/AppContext";
function Copyright() {
    const { b1 } = useContext(AppContext);
    return (  
        <>
        <header>
            <p>Copyright por: {b1}</p>
            
        </header>
        </>
    );
}
export default Copyright;