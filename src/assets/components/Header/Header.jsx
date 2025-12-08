import "./Header.css";
import Copyright from "../Copyright/Copyright.jsx";
import logo from "../logo/logo-mexico.jpeg";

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
