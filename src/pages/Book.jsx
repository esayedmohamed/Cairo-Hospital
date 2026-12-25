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

  const doctor = doctors.find((item) => item.id === form.doctorId);

  const dayAllowed = useMemo(() => {
    if (!doctor || !form.date) return true;
    const day = new Date(form.date).getDay();
    return doctor.availableDays.includes(day);
  }, [doctor, form.date]);

  const bookedTimes = useMemo(
    () =>
      appointments
        .filter(
          (appointment) =>
            appointment.doctorId === form.doctorId &&
            appointment.date === form.date &&
            appointment.status !== "cancelled"
        )
        .map((appointment) => appointment.time),
    [appointments, form.doctorId, form.date]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSuccess(false);
    setError("");
    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "doctorId" || name === "date" ? { time: "" } : {}),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.doctorId ||
      !form.date ||
      !form.time
    ) {
      return setError("من فضلك أكمل جميع البيانات.");
    }
    if (!/^01[0-25]\d{8}$/.test(form.phone)) {
      return setError("رقم الهاتف غير صحيح. مثال: 01012345678.");
    }
    if (!dayAllowed) {
      return setError("الطبيب غير متاح في هذا اليوم.");
    }
    if (bookedTimes.includes(form.time)) {
      return setError("هذا الموعد محجوز بالفعل، من فضلك اختر وقتًا آخر.");
    }

    dispatch({
      type: "CREATE",
      payload: {
        ...form,
        doctorName: doctor.name,
        service: doctor.departmentId,
      },
    });
    setSuccess(true);
    setForm({ name: "", phone: "", doctorId: "", date: "", time: "" });
  };

  return (
    <section className="section">
      <h2>احجز موعدك</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="الاسم بالكامل"
          aria-label="الاسم بالكامل"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="phone"
          type="tel"
          placeholder="رقم الهاتف"
          aria-label="رقم الهاتف"
          value={form.phone}
          onChange={handleChange}
        />

        <select
          name="doctorId"
          value={form.doctorId}
          onChange={handleChange}
          aria-label="اختر الطبيب"
        >
          <option value="">اختر الطبيب</option>
          {doctors.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          min={today()}
          value={form.date}
          onChange={handleChange}
          aria-label="تاريخ الموعد"
        />
        {!dayAllowed && (
          <p className="error">الطبيب غير متاح في هذا اليوم.</p>
        )}

        {doctor && form.date && dayAllowed && (
          <div className="slots" aria-label="الأوقات المتاحة">
            {doctor.slots.map((slot) => {
              const taken = bookedTimes.includes(slot);
              return (
                <button
                  type="button"
                  key={slot}
                  disabled={taken}
                  className={`slot ${form.time === slot ? "selected" : ""}`}
                  onClick={() =>
                    setForm((previous) => ({ ...previous, time: slot }))
                  }
                >
                  {slot}
                </button>
              );
            })}
          </div>
        )}

        {error && <p className="error">{error}</p>}
        {success && (
          <p className="success">
            ✅ تم تسجيل طلب الحجز بنجاح، وهو في انتظار التأكيد.
          </p>
        )}

        <button className="btn" type="submit">
          تأكيد الحجز
        </button>
      </form>
    </section>
  );
}