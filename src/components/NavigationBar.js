import "../assets/styles/NavigationBar.css";

import logo from "../assets/images/logo-icon.png";
import startupIcon from "../assets/images/startup-icon.png";
import marketIcon from "../assets/images/market-icon.png";
import investorIcon from "../assets/images/investor-icon.png";

export default function NavigationBar() {
  function toggleMenu() {
    document.getElementById("navigation").classList.toggle("open");
    document.getElementById("auth").classList.toggle("open");
  }

  return (
    <header className="header wrapper">
      <a href="/" className="header-main">
        <img className="header-logo" src={logo} alt="Логотип Startup" />
        <span className="header-text">Startup</span>
      </a>

      <button className="burger" aria-label="Меню" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className="navigation" id="navigation">
        <ul className="navigation-list">
          <li>
            <a href="/my-startup" className="navigation-item">
              <img className="navigation-icon" src={startupIcon} alt="" />
              <span className="navigation-text">Мій стартап</span>
            </a>
          </li>
          <li>
            <a href="/market" className="navigation-item">
              <img className="navigation-icon" src={marketIcon} alt="" />
              <span className="navigation-text">Ринок</span>
            </a>
          </li>
          <li>
            <a href="/investors" className="navigation-item">
              <img className="navigation-icon" src={investorIcon} alt="" />
              <span className="navigation-text">Інвестори</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="auth" id="auth">
        <a className="auth-item" href="/register">
          Реєстрація
        </a>
        <a className="auth-item" href="/login">
          Вхід
        </a>

        <button className="button red">Вихід</button>
      </div>
    </header>
  );
}
