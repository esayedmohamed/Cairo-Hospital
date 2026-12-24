import { doctors } from "../data/doctors";
import { departments } from "../data/departments";

// بنحاكي تأخير السيرفر (Fake Latency)
const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  async getDoctors() {
    await delay();
    return doctors;
  },
  async getDepartments() {
    await delay(200);
    return departments;
  },
//   ممكن تحذف
  async getBookedSlots(doctorId, date, appointments) {
    await delay(200);
    return appointments
      .filter((a) => a.doctorId === doctorId && a.date === date)
      .map((a) => a.time);
  },
};