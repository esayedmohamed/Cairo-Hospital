import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import { useApp } from "../context/useApp";

const today = () => new Date().toISOString().split("T")[0];

export default function Book() {
  const { appointments, dispatch } = useApp();
  const [params] = useSearchParams();

  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    doctorId: params.get("doctor") || "",
    date: "",
    time: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api.getDoctors().then(setDoctors);
  }, []);

  const doctor = doctors.find((d) => d.id === form.doctorId);

  // هل اليوم المختار متاح للدكتور؟
  const dayAllowed = useMemo(() => {
    if (!doctor || !form.date) return true;
    const day = new Date(form.date).getDay();
    return doctor.availableDays.includes(day);
  }, [doctor, form.date]);

  // الأوقات المحجوزة بالفعل (ما عدا الملغي)
  const bookedTimes = useMemo(
    () =>
      appointments
        .filter(
          (a) =>
            a.doctorId === form.doctorId &&
            a.date === form.date &&
            a.status !== "cancelled"
        )
        .map((a) => a.time),
    [appointments, form.doctorId, form.date]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSuccess(false);
    setError("");
    // لو غيّر الدكتور أو التاريخ، امسح الوقت المختار
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "doctorId" || name === "date" ? { time: "" } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.doctorId || !form.date || !form.time) {
      return setError("من فضلك املأ كل الحقول.");
    }
    if (!/^01[0-25]\d{8}$/.test(form.phone)) {
      return setError("رقم الموبايل غير صحيح (مثال: 01012345678).");
    }
    if (!dayAllowed) {
      return setError("الدكتور غير متاح في هذا اليوم.");
    }
    if (bookedTimes.includes(form.time)) {
      return setError("هذا الموعد محجوز بالفعل، اختر وقتًا آخر.");
    }

    dispatch({ type: "CREATE", payload: { ...form, doctorName: doctor.name, service: doctor.departmentId } });
    setSuccess(true);
    setForm({ name: "", phone: "", doctorId: "", date: "", time: "" });
  };

  return (
    <section className="section">
      <h2>احجز موعدك</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input name="name" placeholder="الاسم بالكامل" value={form.name} onChange={handleChange} />
        <input name="phone" placeholder="رقم الموبايل" value={form.phone} onChange={handleChange} />

        <select name="doctorId" value={form.doctorId} onChange={handleChange}>
          <option value="">اختر الطبيب</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>

        <input type="date" name="date" min={today()} value={form.date} onChange={handleChange} />
        {!dayAllowed && <p className="error">الدكتور غير متاح في هذا اليوم.</p>}

        {doctor && form.date && dayAllowed && (
          <div className="slots">
            {doctor.slots.map((t) => {
              const taken = bookedTimes.includes(t);
              return (
                <button
                  type="button"
                  key={t}
                  disabled={taken}
                  className={`slot ${form.time === t ? "selected" : ""}`}
                  onClick={() => setForm((p) => ({ ...p, time: t }))}
                >
                  {t}
                </button>
              );
            })}
          </div>
        )}

        {error && <p className="error">{error}</p>}
        {success && <p className="success">✅ تم تسجيل الحجز بنجاح، في انتظار التأكيد.</p>}

        <button className="btn" type="submit">تأكيد الحجز</button>
      </form>
    </section>
  );
}