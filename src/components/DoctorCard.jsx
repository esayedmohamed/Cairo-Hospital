import { Link } from "react-router-dom";
import { departments } from "../data/departments";
import "../App.css";

function DoctorCard({ doctor }) {
  const department = departments.find(
    (item) => item.id === doctor.departmentId
  );

  return (
    <article className="card">
      <img
        className="doctor-image"
        src={doctor.image}
        alt={`صورة ${doctor.name}`}
        loading="lazy"
      />
      <h3>{doctor.name}</h3>
      <span className="badge">
        {department?.icon} {department?.name}
      </span>
      <p>{doctor.bio}</p>
      <Link className="btn" to={`/book?doctor=${doctor.id}`}>
        احجز موعدًا مع الطبيب
      </Link>
    </article>
  );
}

export default DoctorCard;