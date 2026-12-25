import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import { departments } from "../data/departments";
import DoctorCard from "../components/DoctorCard";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [params, setParams] = useSearchParams();
  const departmentId = params.get("dept") || "all";

  useEffect(() => {
    api.getDoctors().then((data) => {
      setDoctors(data);
      setLoading(false);
    });
  }, []);

  const filteredDoctors =
    departmentId === "all"
      ? doctors
      : doctors.filter((doctor) => doctor.departmentId === departmentId);

  return (
    <section className="section">
      <h2>أطباؤنا</h2>

      <label htmlFor="department-filter">تصفية حسب التخصص</label>
      <select
        id="department-filter"
        value={departmentId}
        onChange={(event) =>
          setParams(
            event.target.value === "all"
              ? {}
              : { dept: event.target.value }
          )
        }
      >
        <option value="all">جميع التخصصات</option>
        {departments.map((department) => (
          <option key={department.id} value={department.id}>
            {department.name}
          </option>
        ))}
      </select>

      {loading && <p>جارٍ تحميل بيانات الأطباء...</p>}
      {!loading && filteredDoctors.length === 0 && (
        <p>لا يوجد أطباء في هذا التخصص حاليًا.</p>
      )}

      <div className="grid">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </section>
  );
}

export default Doctors;