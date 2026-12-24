import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import { departments } from "../data/departments";
import DoctorCard from "../components/DoctorCard";

function Doctors(){
  const [doctors,setDoctos]=useState([]);
  const [loading,setLoading]=useState(true);
  const [params,setParams]=useSearchParams();
  const dept = params.get("dept") || "all"
  useEffect(()=>{
api.getDoctors().then((data)=>{
setDoctos(data);
setLoading(false);
})
  },[]);
const filtered=
dept==="all"? doctors: doctors.filter((d)=> d.departmentId=== dept);
console.log({ loading, doctors, filtered, dept });
    return(
        <section className="section">
       <h2>أطباؤنا</h2>

<select value={dept}onChange={(e)=>setParams(e.target.value === "all" ? {} : {dept:e.target.value})}>
<option value="all">كل الأقسام</option>
{departments.map((d)=>(
    <option key={d.id} value={d.id}>{d.name}</option>
))}
</select >
{loading && <p>......جاري التحميل</p> }
{ <div className="grid">
      {filtered.map((d) => (
        <DoctorCard key={d.id} doctor={d} />
      ))}
    </div>}
        </section>
    )
}
export default Doctors