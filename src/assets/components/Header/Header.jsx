import "./Header.css";
import Copyright from "../../Copyright";
import logo from "../logo/jax.jpeg";

function Header({ setX1 }) {
    return (
    <>
    <header className="header">
        <div className="site__wrapper">
            <div className="banner site__section">
            <img
                alt="Magical Mexico Logo"
                className="banner__logo"
                src={logo} 
            />
            </div>
        </div>
    </header>
    </>
);
}

export default Header;
