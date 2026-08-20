import { PiBooksFill } from "react-icons/pi";
import "./Header.css";

function Header({ count }) {
  return (
    <header className="header">
      <div className="header__brand">
        <PiBooksFill className="header__icon" />
        <div>
          <h1 className="header__title">Book Store</h1>
          <p className="header__subtitle">Classic literature collection</p>
        </div>
      </div>
      <div className="header__counter">
        Added
        {count > 0 && <span className="header__badge">{count}</span>}
      </div>
    </header>
  );
}

export default Header;
