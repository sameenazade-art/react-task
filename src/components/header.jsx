import Navigation from "./navigation/navigation";
import CompanyLogo from "./CompanyLogo";

function Header() {
    return <header className="my-header">
        <div className="boxContainer">
            <CompanyLogo />
            <Navigation />
            <span className="cart">🛒 Cart (0)</span>
        </div>
    </header>
}

export default Header;  