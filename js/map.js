// Initialize map
const map = L.map("map").setView([26.8206, 30.8025], 6);

// Language
let currentLang = "ar";

// Dark map style
L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  { attribution: "&copy; OpenStreetMap contributors" }
).addTo(map);

// Governorates data
const governorates = [
  {
    key: "cairo",
    nameAr: "القاهرة",
    displayEn: "Cairo",
    coords: [30.0444, 31.2357],
    projects: 120,
    typesAr: "طرق – صحة – إسكان",
    typesEn: "Roads – Healthcare – Housing"
  },
  {
    key: "giza",
    nameAr: "الجيزة",
    displayEn: "Giza",
    coords: [30.0131, 31.2089],
    projects: 85,
    typesAr: "محاور مرورية – تعليم",
    typesEn: "Traffic Axes – Education"
  },
  {
    key: "alexandria",
    nameAr: "الإسكندرية",
    displayEn: "Alexandria",
    coords: [31.2001, 29.9187],
    projects: 60,
    typesAr: "موانئ – طرق",
    typesEn: "Ports – Roads"
  },
  {
    key: "dakahlia",
    nameAr: "الدقهلية",
    displayEn: "Dakahlia",
    coords: [31.0409, 31.3785],
    projects: 65,
    typesAr: "صحة – تعليم – طرق",
    typesEn: "Healthcare – Education – Roads"
  },
  {
    key: "sharqia",
    nameAr: "الشرقية",
    displayEn: "Sharqia",
    coords: [30.5877, 31.5020],
    projects: 70,
    typesAr: "صناعات – زراعة – طرق",
    typesEn: "Industries – Agriculture – Roads"
  },
  {
    key: "gharbia",
    nameAr: "الغربية",
    displayEn: "Gharbia",
    coords: [30.7939, 31.0004],
    projects: 60,
    typesAr: "صناعات نسيجية – صحة",
    typesEn: "Textile Industries – Healthcare"
  },
  {
    key: "monufia",
    nameAr: "المنوفية",
    displayEn: "Monufia",
    coords: [30.5973, 30.9876],
    projects: 55,
    typesAr: "صناعات دوائية – طرق",
    typesEn: "Pharmaceutical Industries – Roads"
  },
  {
    key: "qalyubia",
    nameAr: "القليوبية",
    displayEn: "Qalyubia",
    coords: [30.4141, 31.2144],
    projects: 75,
    typesAr: "صحة – طرق – إسكان",
    typesEn: "Healthcare – Roads – Housing"
  },
  {
    key: "beheira",
    nameAr: "البحيرة",
    displayEn: "Beheira",
    coords: [30.8485, 30.3431],
    projects: 68,
    typesAr: "طرق – موانئ – زراعة",
    typesEn: "Roads – Ports – Agriculture"
  },
  {
    key: "kafrElsheikh",
    nameAr: "كفر الشيخ",
    displayEn: "Kafr El-Sheikh",
    coords: [31.1117, 30.9399],
    projects: 58,
    typesAr: "تعليم – ثروة سمكية – طرق",
    typesEn: "Education – Fisheries – Roads"
  },
  {
    key: "damietta",
    nameAr: "دمياط",
    displayEn: "Damietta",
    coords: [31.4175, 31.8144],
    projects: 62,
    typesAr: "موانئ – صناعات – طرق",
    typesEn: "Ports – Industries – Roads"
  },
  {
    key: "portSaid",
    nameAr: "بورسعيد",
    displayEn: "Port Said",
    coords: [31.2565, 32.2841],
    projects: 80,
    typesAr: "منطقة اقتصادية – موانئ – لوجستيات",
    typesEn: "Economic Zone – Ports – Logistics"
  },
  {
    key: "ismailia",
    nameAr: "الإسماعيلية",
    displayEn: "Ismailia",
    coords: [30.5965, 32.2715],
    projects: 72,
    typesAr: "صناعات – سياحة – طرق",
    typesEn: "Industries – Tourism – Roads"
  },
  {
    key: "suez",
    nameAr: "السويس",
    displayEn: "Suez",
    coords: [29.9668, 32.5498],
    projects: 78,
    typesAr: "موانئ – صناعات بترولية – طرق",
    typesEn: "Ports – Petroleum Industries – Roads"
  },
  {
    key: "northSinai",
    nameAr: "شمال سيناء",
    displayEn: "North Sinai",
    coords: [31.1321, 33.8033],
    projects: 85,
    typesAr: "استصلاح أراضي – طرق – أمن",
    typesEn: "Land Reclamation – Roads – Security"
  },
  {
    key: "southSinai",
    nameAr: "جنوب سيناء",
    displayEn: "South Sinai",
    coords: [28.5331, 33.9759],
    projects: 90,
    typesAr: "سياحة – طرق – مطارات",
    typesEn: "Tourism – Roads – Airports"
  },
  {
    key: "fayoum",
    nameAr: "الفيوم",
    displayEn: "Fayoum",
    coords: [29.3084, 30.8428],
    projects: 52,
    typesAr: "سياحة – طرق – آثار",
    typesEn: "Tourism – Roads – Antiquities"
  },
  {
    key: "beniSuef",
    nameAr: "بني سويف",
    displayEn: "Beni Suef",
    coords: [29.0661, 31.0994],
    projects: 65,
    typesAr: "صناعات ثقيلة – طرق – صحة",
    typesEn: "Heavy Industries – Roads – Healthcare"
  },
  {
    key: "minya",
    nameAr: "المنيا",
    displayEn: "Minya",
    coords: [28.1099, 30.7503],
    projects: 70,
    typesAr: "تعليم – استصلاح أراضي – طرق",
    typesEn: "Education – Land Reclamation – Roads"
  },
  {
    key: "asyut",
    nameAr: "أسيوط",
    displayEn: "Asyut",
    coords: [27.1783, 31.1859],
    projects: 68,
    typesAr: "بنية تحتية – صحة – طرق",
    typesEn: "Infrastructure – Healthcare – Roads"
  },
  {
    key: "sohag",
    nameAr: "سوهاج",
    displayEn: "Sohag",
    coords: [26.5569, 31.6948],
    projects: 62,
    typesAr: "تعليم – آثار – طرق",
    typesEn: "Education – Antiquities – Roads"
  },
  {
    key: "qena",
    nameAr: "قنا",
    displayEn: "Qena",
    coords: [26.1644, 32.7269],
    projects: 58,
    typesAr: "طرق – مياه – زراعة",
    typesEn: "Roads – Water – Agriculture"
  },
  {
    key: "luxor",
    nameAr: "الأقصر",
    displayEn: "Luxor",
    coords: [25.6872, 32.6396],
    projects: 75,
    typesAr: "سياحة – آثار – طرق",
    typesEn: "Tourism – Antiquities – Roads"
  },
  {
    key: "aswan",
    nameAr: "أسوان",
    displayEn: "Aswan",
    coords: [24.0889, 32.8998],
    projects: 82,
    typesAr: "طاقة متجددة – سياحة – طرق",
    typesEn: "Renewable Energy – Tourism – Roads"
  },
  {
    key: "redSea",
    nameAr: "البحر الأحمر",
    displayEn: "Red Sea",
    coords: [25.5300, 33.8200],
    projects: 88,
    typesAr: "سياحة – طرق – موانئ",
    typesEn: "Tourism – Roads – Ports"
  },
  {
    key: "newValley",
    nameAr: "الوادي الجديد",
    displayEn: "New Valley",
    coords: [25.4400, 28.9630],
    projects: 95,
    typesAr: "استصلاح أراضي – طرق – زراعة",
    typesEn: "Land Reclamation – Roads – Agriculture"
  },
  {
    key: "matruh",
    nameAr: "مطروح",
    displayEn: "Matrouh",
    coords: [31.3547, 27.2373],
    projects: 72,
    typesAr: "سياحة – طرق – مطارات",
    typesEn: "Tourism – Roads – Airports"
  }
];
// Custom small icon
const govIcon = L.divIcon({
  className: "gov-dot",
  html: `<div></div>`,
  iconSize: [10, 10]
});

// Add markers
governorates.forEach(gov => {
  const marker = L.marker(gov.coords, { icon: govIcon }).addTo(map);

  marker.bindPopup(`
    <div class="popup">
      <h3>${currentLang === "ar" ? gov.nameAr : gov.displayEn}</h3>
      <p><strong>${currentLang === "ar" ? "عدد المشروعات" : "Projects"}:</strong> ${gov.projects}</p>
      <p><strong>${currentLang === "ar" ? "الأنواع" : "Types"}:</strong>
        ${currentLang === "ar" ? gov.typesAr : gov.typesEn}
      </p>
      <button onclick="openGovernorate('${gov.key}')">
        ${currentLang === "ar" ? "عرض المزيد" : "View more"}
      </button>
    </div>
  `);
});

// Navigate
function openGovernorate(key) {
  window.location.href = `governorate.html?gov=${key}`;
}
