import { NavLink } from "react-router-dom";
import { hospital } from "../data/hospital";
import "../App.css";

function Navbar() {
  return (
    <header className="navbar notranslate" translate="no" dir="rtl">
      <h1 className="logo notranslate" translate="no">
        🏥 {hospital.name}
      </h1>
      <nav className="notranslate" translate="no" aria-label="القائمة الرئيسية">
        <NavLink to="/" translate="no">الرئيسية</NavLink>
        <NavLink to="/doctors" translate="no">الأطباء</NavLink>
        <NavLink to="/book" translate="no">احجز موعد</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;