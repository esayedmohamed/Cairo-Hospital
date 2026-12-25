import adam from "/images/adam.jpg";
import elsayed from "/images/elsayed.jpg";
import rode from "/images/rode.jpg";
import rona from "/images/rona.jpg";
import roma21 from "/images/roma21.jpg";

export const doctors = [
  {
    id: "d1",
    name: "د. آدم السيد",
    departmentId: "cardiology",
    bio: "استشاري أمراض القلب والقسطرة التداخلية، بخبرة تزيد على 15 عامًا.",
    image: adam,
    // مربع الوجه داخل الصورة الأصلية بالبكسل
    crop: { x: 205, y: 20, size: 320, width: 720 },
    availableDays: [0, 2, 4],
    slots: ["09:00", "10:00", "11:00", "13:00", "14:00"],
  },
  {
    id: "d2",
    name: "د. رانيا محمد",
    departmentId: "neurology",
    bio: "أستاذة المخ والأعصاب، متخصصة في علاج الصداع المزمن والصرع.",
    image: rona,
    // مربع الوجه داخل الصورة الأصلية بالبكسل
    crop: { x: 80, y: 300, size: 300, width: 469 },
    availableDays: [1, 3],
    slots: ["10:00", "11:00", "12:00", "15:00"],
  },
  {
    id: "d3",
    name: "د. السيد محمد",
    departmentId: "pediatrics",
    bio: "استشاري طب الأطفال وحديثي الولادة.",
    image: elsayed,
    // مربع الوجه داخل الصورة الأصلية بالبكسل
    crop: { x: 241, y: 10, size: 320, width: 720 },
    availableDays: [0, 1, 2, 3, 4],
    slots: ["09:00", "09:30", "10:00", "10:30", "11:00"],
  },
  {
    id: "d4",
    name: "د. رودينا السيد",
    departmentId: "dentistry",
    bio: "طبيبة أسنان متخصصة في تجميل الأسنان وزراعتها.",
    image: rode,
    // مربع الوجه داخل الصورة الأصلية بالبكسل
    crop: { x: 73, y: 15, size: 380, width: 600 },
    availableDays: [2, 4, 6],
    slots: ["12:00", "13:00", "14:00", "16:00"],
  },
  {
    id: "d5",
    name: "د. روميساء السيد",
    departmentId: "orthopedics",
    bio: "أخصائية جراحة العظام وإصابات الملاعب والعلاج الطبيعي.",
    image: roma21,
    // مربع الوجه داخل الصورة الأصلية بالبكسل
    crop: { x: 84, y: 120, size: 480, width: 714 },
    availableDays: [0, 2, 3],
    slots: ["09:00", "10:00", "12:00", "15:00"],
  },
  {
    id: "d6",
    name: "د. نادية عصام",
    departmentId: "ophthalmology",
    bio: "استشارية جراحة القرنية وتصحيح الإبصار بالليزر.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    availableDays: [1, 3, 4],
    slots: ["10:00", "11:00", "13:00", "14:00"],
  },
  {
    id: "d7",
    name: "د. عمر فاروق",
    departmentId: "cardiology",
    bio: "أخصائي أمراض القلب والأوعية الدموية وتخطيط القلب بالمجهود.",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    availableDays: [1, 2, 4],
    slots: ["09:00", "10:30", "12:00"],
  },
  {
    id: "d8",
    name: "د. ريم الجمال",
    departmentId: "pediatrics",
    bio: "أخصائية طب الأطفال والتغذية العلاجية للأطفال.",
    image: "https://randomuser.me/api/portraits/women/26.jpg",
    availableDays: [0, 2, 3, 4],
    slots: ["11:00", "12:00", "13:00", "14:00"],
  },
];