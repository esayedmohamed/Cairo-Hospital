import { Link } from "react-router-dom";
import { departments } from "../data/departments";
import "../App.css";

function DoctorCard({ doctor }) {
  const department = departments.find(
    (item) => item.id === doctor.departmentId
  );

  // نكبّر الصورة ونحركها بحيث يملأ مربع الوجه الدائرة
  const { crop } = doctor;
  const cropStyle = crop && {
    position: "absolute",
    width: `${(crop.width / crop.size) * 100}%`,
    left: `${(-crop.x / crop.size) * 100}%`,
    top: `${(-crop.y / crop.size) * 100}%`,
  };

  return (
    <article className="card">
      <div className="avatar">
        <img
          src={doctor.image}
          alt={`صورة ${doctor.name}`}
          style={cropStyle}
          loading="lazy"
        />
      </div>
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