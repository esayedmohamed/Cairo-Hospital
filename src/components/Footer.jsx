import { hospital } from "../data/hospital"

function Footer(){

    return(
<footer className="footer">
    <p>@ {new Date().getFullYear()} {hospital.name}</p>
    <p>{hospital.name} | {hospital.email}</p>
</footer>
    )
}
export default Footer