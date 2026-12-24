import { Link } from "react-router-dom";
import { departments } from "../data/departments";
import '../App.css'
function DoctorCard({doctor}){
    const dept = departments.find((d)=>d.id ===doctor.departmentId);

    return (
    <article className="card">
      <img src={doctor.image} alt={doctor.name} />
      <h3>{doctor.name}</h3>
      <span className="badge">{dept?.icon} {dept?.name}</span>
      <p>{doctor.bio}</p>
      <Link className="btn" to={`/book?doctor=${doctor.id}`}>
        احجز مع الدكتور
      </Link>
    </article>
  );
}
export default DoctorCard