import DoctorCard from "../components/DoctorCard";
import { departments } from "../data/departments";
import { doctors } from "../data/doctors";
import { hospital } from "../data/hospital";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${hospital.heroImage})` }}
        aria-label="صورة رئيسية لمستشفى القاهرة التخصصي"
      >
        <div className="hero-overlay">
          <h2>{hospital.tagline}</h2>
          <Link className="btn btn-big" to="/book">
            احجز موعدك الآن
          </Link>
        </div>
      </section>

      <section className="stats">
        {hospital.stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <h2>عن المستشفى</h2>
        <p>{hospital.about}</p>
      </section>

      <section className="section">
        <h2>أقسامنا الطبية</h2>
        <div className="grid">
          {departments.map((department) => (
            <Link
              className="dept"
              key={department.id}
              to={`/doctors?dept=${department.id}`}
            >
              <span className="icon">{department.icon}</span>
              <h4>{department.name}</h4>
              <small>{department.nameEn}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>أطباؤنا</h2>
        <div className="grid">
          {doctors.slice(0, 4).map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
        <Link className="btn" to="/doctors">
          عرض جميع الأطباء
        </Link>
      </section>
    </>
  );
}

export default Home;