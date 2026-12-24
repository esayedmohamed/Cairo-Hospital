import { NavLink } from "react-router-dom"
import { hospital } from "../data/hospital"
import '../App.css'
 function Navbar(){

    return(
        <header className="navbar">
      <h1 className="logo">🏥 {hospital.name}</h1>

<nav>
    <NavLink to="/">الرئيسية</NavLink>
    <NavLink to="/doctors">الأطباء</NavLink>
    <NavLink to="/book">احجز موعد</NavLink>
</nav>
        </header>
    )
}
export default Navbar