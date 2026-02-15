// js/projects-data.js - بيانات المشاريع مع روابط الملفات
// نسخة مبسطة - مجلد files واحد

const PROJECTS = [
    {
        id: 1,
        title: "مدينة الجلالة للصناعات الدوائية",
        governorate: "السويس",
        sector: "صناعة",
        subSector: "صناعات دوائية",
        description: "مدينة صناعية متكاملة لتصنيع الأدوية والمستلزمات الطبية",
        details: "تقع على مساحة 2 مليون متر مربع، تضم 50 مصنعاً ومنطقة لوجستية متكاملة",
        investment: 1500000000,
        roi: "25%",
        duration: "3 سنوات",
        minInvestment: 50000000,
        image: "🏭",
        status: "قيد الإنشاء",
        supervisor: "هيئة التنمية الصناعية",
        files: {
            feasibility: "files/الجلالة-دراسة-الجدوى.pdf",
            financial: "files/excel1.xlsx",
            images: "files/الجلالة-صور.zip"
        }
    },
    {
        id: 2,
        title: "مجمع الألواح الشمسية ببنبان",
        governorate: "أسوان",
        sector: "طاقة",
        subSector: "طاقة متجددة",
        description: "أكبر محطة طاقة شمسية في العالم بقدرة 1465 ميجاوات",
        details: "يضم 32 محطة شمسية على مساحة 37 كم²، يوفر الطاقة لـ 350 ألف منزل",
        investment: 42000000000,
        roi: "30%",
        duration: "4 سنوات",
        minInvestment: 100000000,
        image: "☀️",
        status: "قيد التشغيل",
        supervisor: "وزارة الكهرباء",
        files: {
            feasibility: "files/بنبان-دراسة-الجدوى.pdf",
            financial: "files/بنبان-بيانات-مالية.xlsx",
            images: "files/بنبان-صور.zip"
        }
    },
    {
        id: 3,
        title: "المركز اللوجستي بالروبيكي",
        governorate: "القاهرة",
        sector: "خدمات",
        subSector: "نقل وتخزين",
        description: "مركز تخزين وتوزيع متطور لمنتجات الجلود",
        details: "مدينة الجلود المتكاملة على مساحة 500 فدان، تضم 1000 ورشة ومصنع",
        investment: 400000000,
        roi: "20%",
        duration: "18 شهر",
        minInvestment: 15000000,
        image: "📦",
        status: "يطلب مستثمرين",
        supervisor: "وزارة التجارة",
        files: {
            feasibility: "files/الروبيكي-دراسة-الجدوى.pdf",
            financial: "files/الروبيكي-بيانات-مالية.xlsx",
            images: "files/الروبيكي-صور.zip"
        }
    },
    {
        id: 4,
        title: "مزرعة السمك البلطي",
        governorate: "كفر الشيخ",
        sector: "زراعة",
        subSector: "استزراع سمكي",
        description: "مزرعة سمكية متكاملة بنظام الأحواض والبيوت المحمية",
        details: "تنتج 25 ألف طن سنوياً، توفر 1200 فرصة عمل",
        investment: 200000000,
        roi: "35%",
        duration: "سنة",
        minInvestment: 10000000,
        image: "🐟",
        status: "يطلب مستثمرين",
        supervisor: "وزارة الزراعة",
        files: {
            feasibility: "files/كفرالشيخ-دراسة-الجدوى.pdf",
            financial: "files/كفرالشيخ-بيانات-مالية.xlsx",
            images: "files/كفرالشيخ-صور.zip"
        }
    },
    {
        id: 5,
        title: "منتجع سياحي بالعلمين",
        governorate: "مطروح",
        sector: "سياحة",
        subSector: "فنادق",
        description: "منتجع سياحي متكامل على ساحل البحر المتوسط",
        details: "يضم 500 غرفة و200 شاليه و50 محلاً تجارياً",
        investment: 2500000000,
        roi: "20%",
        duration: "4 سنوات",
        minInvestment: 100000000,
        image: "🏨",
        status: "مطروح للاستثمار",
        supervisor: "وزارة السياحة",
        files: {
            feasibility: "files/العلمين-دراسة-الجدوى.pdf",
            financial: "files/العلمين-بيانات-مالية.xlsx",
            images: "files/العلمين-صور.zip"
        }
    }
];

// تصدير البيانات للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PROJECTS;
}