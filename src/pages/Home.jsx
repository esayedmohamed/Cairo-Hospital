import DoctorCard from "../components/DoctorCard";
import { departments } from "../data/departments";
import { doctors } from "../data/doctors";
import { hospital } from "../data/hospital";
import { Link } from "react-router-dom";

function Home(){
    return (
       <>
       {/* القسم الأول: Hero */}
       <section className="hero" style={{backgroundImage:`url(${hospital.heroImage})`}}>
<div className="hero-overlay">
  <h2>{hospital.tagline}</h2>
  <Link className="btn  btn-big" to="/book">إحجز موعدك الان</Link>  

</div>
       </section>
       {/* القسم التاني: Stats */}
       <section className="stats">
        {
            hospital.stats.map((s)=>(
                <div key={s.label}>
<strong>{s.value}</strong>
<span>{s.label}</span>
                </div>
            ))}
       </section>
       {/* القسم التالت: About */}
       <section className="section">
        <h2>عن المستشفي</h2>
        <p>{hospital.about}</p>
       </section>

       {/* القسم الرابع: Departments */}
       <section className="section">
        <h2>أقسامنا الطبية</h2>
        <div className="grid">
    {departments.map((d)=>(
        <Link  className="dept"  key={d.id} to={`/doctors?dept=${d.id}`}>
            <span className="icon">{d.icon}</span>
            <h4>{d.name}</h4>
            <small>{d.nameEn}</small>
        </Link>
    ))}
        </div>
       </section>
       <section className="section">
  <h2>أطباؤنا</h2>
  <div className="grid">
    {doctors.slice(0, 4).map((d) => (
      <DoctorCard key={d.id} doctor={d} />
    ))}
  </div>
  <Link className="btn" to="/doctors">عرض كل الأطباء</Link>
</section>
       </>
    );
}
export default Home;