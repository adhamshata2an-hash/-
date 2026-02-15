const GOVERNORATES = {
  cairo: {
    name: "القاهرة",
    nameEn: "Cairo",
    desc: "عاصمة مصر والقلب النابض للوطن",
    stats: {
      projects: 187,
      roads: 520,
      hospitals: 42,
      jobs: 75000,
      investment: "750 مليار جنيه"
    },
    achievements: [
      { year: 2023, text: "تطوير محور المشير بالتجمع الخامس بطول 12 كم", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "افتتاح 12 محطة جديدة بالخط الثالث للمترو", icon: "🚇", category: "مواصلات" },
      { year: 2021, text: "إنشاء كوبري المنيب الجديد بتكلفة 2.3 مليار جنيه", icon: "🌉", category: "كباري" },
      { year: 2023, text: "تطوير محيط الأهرامات وتحويلها لمتحف مفتوح", icon: "🏛️", category: "سياحة" }
    ],
    timeline: [
      { year: 2019, text: "بدء مشروع تطوير العاصمة الإدارية" },
      { year: 2020, text: "تشغيل أولى مراحل الخط الثالث للمترو" },
      { year: 2021, text: "افتتاح محور 26 يوليو" },
      { year: 2022, text: "انتهاء تطوير كورنيش النيل" },
      { year: 2023, text: "تدشين محور المشير" }
    ]
  },

  giza: {
    name: "الجيزة",
    nameEn: "Giza",
    desc: "بوابة الصعيد وموطن الأهرامات",
    stats: {
      projects: 132,
      roads: 380,
      hospitals: 28,
      jobs: 42000,
      investment: "420 مليار جنيه"
    },
    achievements: [
      { year: 2023, text: "تطوير محور المريوطية والطريق الدائري", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "إنشاء كوبري أكتوبر الجديد بطول 850 متر", icon: "🌉", category: "كباري" },
      { year: 2021, text: "توسعة طريق الفيوم الصحراوي لـ 6 حارات", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "إنشاء محطة معالجة مياه الصرف بالشيخ زايد", icon: "💧", category: "مرافق" }
    ],
    timeline: [
      { year: 2020, text: "بدء تطوير محاور الجيزة" },
      { year: 2021, text: "افتتاح كوبري أكتوبر" },
      { year: 2022, text: "انتهاء مشروع الصرف الصحي" },
      { year: 2023, text: "تدشين محور المريوطية" }
    ]
  },

  alexandria: {
    name: "الإسكندرية",
    nameEn: "Alexandria",
    desc: "عروس البحر المتوسط وميناء مصر الأول",
    stats: {
      projects: 156,
      roads: 310,
      hospitals: 33,
      jobs: 58000,
      investment: "380 مليار جنيه"
    },
    achievements: [
      { year: 2023, text: "تطوير الكورنيش من القباري إلى المنتزه", icon: "🌊", category: "سياحة" },
      { year: 2022, text: "إنشاء محطة معالجة مياه الأمطار بالعامرية", icon: "🌧️", category: "مرافق" },
      { year: 2021, text: "تطوير محور المحمودية وميدان المساحة", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "تشغيل مشروع النقل الجماعي السريع BRT", icon: "🚌", category: "مواصلات" }
    ],
    timeline: [
      { year: 2019, text: "بدء تطوير الكورنيش" },
      { year: 2021, text: "إنشاء محطة المعالجة" },
      { year: 2022, text: "افتتاح محور المحمودية" },
      { year: 2023, text: "تشغيل مشروع BRT" }
    ]
  },

  dakahlia: {
    name: "الدقهلية",
    nameEn: "Dakahlia",
    desc: "قلب الدلتا ومركز التعليم العالي",
    stats: {
      projects: 98,
      roads: 210,
      hospitals: 22,
      jobs: 32000,
      investment: "280 مليار جنيه"
    },
    achievements: [
      { year: 2021, text: "المدينة الطبية الجديدة بالمنصورة", icon: "🏥", category: "صحة" },
      { year: 2022, text: "تطوير الطريق الزراعي منطلس - المنصورة", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "مشروع الصرف الصحي لمدينة ميت غمر", icon: "💧", category: "مرافق" },
      { year: 2020, text: "تحديث معامل كلية الطب جامعة المنصورة", icon: "🎓", category: "تعليم" }
    ],
    timeline: [
      { year: 2021, text: "بدء إنشاء المدينة الطبية" },
      { year: 2022, text: "تطوير الطرق الرئيسية" },
      { year: 2023, text: "توسعة شبكة الصرف الصحي" }
    ]
  },

  sharqia: {
    name: "الشرقية",
    nameEn: "Sharqia",
    desc: "مهد الثورات المصرية ومخزن الغلال",
    stats: {
      projects: 115,
      roads: 290,
      hospitals: 25,
      jobs: 45000,
      investment: "320 مليار جنيه"
    },
    achievements: [
      { year: 2020, text: "إنشاء مجمع الصناعات الغذائية بالعاشر من رمضان", icon: "🏭", category: "صناعة" },
      { year: 2022, text: "تطوير طريق بلبيس - الزقازيق", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "مشروع تحسين الري في أراضي الدلتا", icon: "🌾", category: "زراعة" },
      { year: 2021, text: "توسعة مستشفى الزقازيق العام", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2020, text: "إنشاء مجمع الصناعات الغذائية" },
      { year: 2022, text: "تطوير طرق المحافظة" },
      { year: 2023, text: "تحسين شبكات الري" }
    ]
  },

  gharbia: {
    name: "الغربية",
    nameEn: "Gharbia",
    desc: "عاصمة الصناعة النسيجية",
    stats: {
      projects: 95,
      roads: 240,
      hospitals: 21,
      jobs: 38000,
      investment: "260 مليار جنيه"
    },
    achievements: [
      { year: 2021, text: "تطوير مدينة طنطا الصناعية", icon: "🏭", category: "صناعة" },
      { year: 2022, text: "مشروع الصرف الصحي لمركز بسيون", icon: "💧", category: "مرافق" },
      { year: 2023, text: "تحديث مستشفى طنطا الجامعي", icon: "🏥", category: "صحة" },
      { year: 2020, text: "إنشاء محطة معالجة مياه الصرف الصناعي بالمحلة", icon: "🏭", category: "صناعة" }
    ],
    timeline: [
      { year: 2021, text: "تطوير المناطق الصناعية" },
      { year: 2022, text: "تحسين الخدمات الصحية" },
      { year: 2023, text: "توسعة شبكات الصرف" }
    ]
  },

  monufia: {
    name: "المنوفية",
    nameEn: "Monufia",
    desc: "محافظة الفلاحين والزراعة المتميزة",
    stats: {
      projects: 88,
      roads: 195,
      hospitals: 19,
      jobs: 29000,
      investment: "210 مليار جنيه"
    },
    achievements: [
      { year: 2020, text: "تطوير الطريق السريع شبين الكوم - منوف", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "إنشاء مجمع صناعي للأدوية", icon: "💊", category: "صناعة" },
      { year: 2023, text: "مشروع تحسين جودة مياه الشرب", icon: "💧", category: "مرافق" },
      { year: 2021, text: "توسعة مستشفى شبين الكوم التعليمي", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2020, text: "تطوير البنية التحتية" },
      { year: 2022, text: "إنشاء المجمع الصناعي" },
      { year: 2023, text: "تحسين خدمات المياه" }
    ]
  },

  qalyubia: {
    name: "القليوبية",
    nameEn: "Qalyubia",
    desc: "بوابة الدلتا الشرقية",
    stats: {
      projects: 102,
      roads: 255,
      hospitals: 24,
      jobs: 41000,
      investment: "310 مليار جنيه"
    },
    achievements: [
      { year: 2019, text: "تطوير محور شبين القناطر", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "إنشاء المدينة الطبية ببنها", icon: "🏥", category: "صحة" },
      { year: 2023, text: "مشروع الصرف الصحي لمدينة الخانكة", icon: "💧", category: "مرافق" },
      { year: 2022, text: "توسعة طريق القاهرة - الإسكندرية الزراعي", icon: "🛣️", category: "طرق" }
    ],
    timeline: [
      { year: 2019, text: "بدء تطوير المحاور" },
      { year: 2021, text: "إنشاء المدينة الطبية" },
      { year: 2023, text: "تحسين شبكات الصرف" }
    ]
  },

  beheira: {
    name: "البحيرة",
    nameEn: "Beheira",
    desc: "سلة الغذاء وميناء مصر الغربي",
    stats: {
      projects: 107,
      roads: 275,
      hospitals: 22,
      jobs: 36000,
      investment: "290 مليار جنيه"
    },
    achievements: [
      { year: 2020, text: "مشروع تطوير طريق إدكو - رشيد الساحلي", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "إنشاء محطة معالجة مياه الصرف الصناعي بدمنهور", icon: "🏭", category: "صناعة" },
      { year: 2023, text: "تطوير ميناء رشيد السياحي", icon: "⚓", category: "سياحة" },
      { year: 2021, text: "مشروع تحسين الري في الأراضي الزراعية", icon: "🌾", category: "زراعة" }
    ],
    timeline: [
      { year: 2020, text: "تطوير الطرق الساحلية" },
      { year: 2022, text: "تحسين الخدمات البلدية" },
      { year: 2023, text: "تطوير الموانئ" }
    ]
  },

  kafrElsheikh: {
    name: "كفر الشيخ",
    nameEn: "Kafr El-Sheikh",
    desc: "عاصمة الأرز والثروة السمكية",
    stats: {
      projects: 92,
      roads: 220,
      hospitals: 20,
      jobs: 31000,
      investment: "240 مليار جنيه"
    },
    achievements: [
      { year: 2021, text: "إنشاء جامعة كفر الشيخ التكنولوجية", icon: "🎓", category: "تعليم" },
      { year: 2022, text: "تطوير طريق كفر الشيخ - بلطيم الساحلي", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "مشروع الاستزراع السمكي المتطور", icon: "🐟", category: "زراعة" },
      { year: 2020, text: "توسعة مستشفى كفر الشيخ العام", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2021, text: "إنشاء الجامعة التكنولوجية" },
      { year: 2022, text: "تطوير الطرق" },
      { year: 2023, text: "تنمية الثروة السمكية" }
    ]
  },

  damietta: {
    name: "دمياط",
    nameEn: "Damietta",
    desc: "عاصمة الأثاث وميناء الدلتا الشمالي",
    stats: {
      projects: 105,
      roads: 230,
      hospitals: 18,
      jobs: 35000,
      investment: "270 مليار جنيه"
    },
    achievements: [
      { year: 2020, text: "تطوير ميناء دمياط الجديد", icon: "⚓", category: "موانئ" },
      { year: 2022, text: "إنشاء مجمع صناعات الأثاث المتكامل", icon: "🪑", category: "صناعة" },
      { year: 2023, text: "مشروع حماية الشواطئ من التآكل", icon: "🏖️", category: "بيئة" },
      { year: 2021, text: "توسعة طريق دمياط - المنزلة", icon: "🛣️", category: "طرق" }
    ],
    timeline: [
      { year: 2020, text: "تطوير الميناء" },
      { year: 2022, text: "إنشاء المجمع الصناعي" },
      { year: 2023, text: "حماية الشواطئ" }
    ]
  },

  portSaid: {
    name: "بورسعيد",
    nameEn: "Port Said",
    desc: "مدينة الحرية وبوابة قناة السويس الشمالية",
    stats: {
      projects: 118,
      roads: 245,
      hospitals: 20,
      jobs: 42000,
      investment: "350 مليار جنيه"
    },
    achievements: [
      { year: 2015, text: "إنطقة المنطقة الاقتصادية لقناة السويس", icon: "🏗️", category: "اقتصادية" },
      { year: 2020, text: "تطوير ميناء بورسعيد الغربي", icon: "⚓", category: "موانئ" },
      { year: 2023, text: "مشروع تحويل المدينة إلى منطقة لوجستية عالمية", icon: "🚚", category: "لوجستيات" },
      { year: 2022, text: "توسعة طريق بورسعيد - الإسماعيلية", icon: "🛣️", category: "طرق" }
    ],
    timeline: [
      { year: 2015, text: "بدء المنطقة الاقتصادية" },
      { year: 2020, text: "تطوير الموانئ" },
      { year: 2023, text: "تحسين البنية التحتية" }
    ]
  },

  ismailia: {
    name: "الإسماعيلية",
    nameEn: "Ismailia",
    desc: "مدينة الثغرة الباسلة",
    stats: {
      projects: 96,
      roads: 265,
      hospitals: 19,
      jobs: 33000,
      investment: "300 مليار جنيه"
    },
    achievements: [
      { year: 2018, text: "إنطقة منطقة الصناعات الهندسية والتكنولوجية", icon: "🏭", category: "صناعة" },
      { year: 2021, text: "تطوير كورنيش الإسماعيلية", icon: "🌊", category: "سياحة" },
      { year: 2023, text: "مشروع تحسين مياه الشرب من ترعة الإسماعيلية", icon: "💧", category: "مرافق" },
      { year: 2022, text: "توسعة طريق الإسماعيلية - السويس", icon: "🛣️", category: "طرق" }
    ],
    timeline: [
      { year: 2018, text: "بدء المنطقة الصناعية" },
      { year: 2021, text: "تطوير الكورنيش" },
      { year: 2023, text: "تحسين خدمات المياه" }
    ]
  },

  suez: {
    name: "السويس",
    nameEn: "Suez",
    desc: "بوابة قناة السويس الجنوبية",
    stats: {
      projects: 112,
      roads: 240,
      hospitals: 17,
      jobs: 37000,
      investment: "340 مليار جنيه"
    },
    achievements: [
      { year: 2019, text: "تطوير ميناء السويس", icon: "⚓", category: "موانئ" },
      { year: 2021, text: "إنشاء مصفاة البترول الجديدة", icon: "🛢️", category: "صناعة" },
      { year: 2023, text: "مشروع تحسين الطرق الداخلية", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "توسعة مستشفى السويس العام", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2019, text: "تطوير الميناء" },
      { year: 2021, text: "إنشاء المصفاة" },
      { year: 2023, text: "تحسين الخدمات الصحية" }
    ]
  },

  northSinai: {
    name: "شمال سيناء",
    nameEn: "North Sinai",
    desc: "بوابة مصر الشرقية وحصن الوطن",
    stats: {
      projects: 125,
      roads: 380,
      hospitals: 15,
      jobs: 28000,
      investment: "410 مليار جنيه"
    },
    achievements: [
      { year: 2018, text: "مشروع استصلاح 500 ألف فدان بمنطقة بئر العبد", icon: "🌾", category: "زراعة" },
      { year: 2020, text: "إنشاء طريق المحور العمراني الشمالي", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "تطوير مدينة العريش الجديدة", icon: "🏙️", category: "إسكان" },
      { year: 2022, text: "مشروع تحسين الخدمات للمواطنين", icon: "🏘️", category: "خدمات" }
    ],
    timeline: [
      { year: 2018, text: "بدء مشروع الاستصلاح" },
      { year: 2020, text: "إنشاء الطرق الاستراتيجية" },
      { year: 2023, text: "تطوير المدن الجديدة" }
    ]
  },

  southSinai: {
    name: "جنوب سيناء",
    nameEn: "South Sinai",
    desc: "جوهرة السياحة المصرية",
    stats: {
      projects: 138,
      roads: 320,
      hospitals: 16,
      jobs: 52000,
      investment: "480 مليار جنيه"
    },
    achievements: [
      { year: 2020, text: "افتتاح طريق شرم الشيخ - العوجة", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "إنشاء مطار سانت كاترين الدولي", icon: "✈️", category: "طيران" },
      { year: 2023, text: "تطوير منتجعات الغردقة وشرم الشيخ", icon: "🏨", category: "سياحة" },
      { year: 2021, text: "مشروع تحسين البنية التحتية للسياحة", icon: "🏗️", category: "بنية تحتية" }
    ],
    timeline: [
      { year: 2020, text: "تطوير الطرق" },
      { year: 2022, text: "افتتاح المطار الدولي" },
      { year: 2023, text: "تطوير المنتجعات السياحية" }
    ]
  },

  fayoum: {
    name: "الفيوم",
    nameEn: "Fayoum",
    desc: "واحة الصحراء وبحيرة القرون",
    stats: {
      projects: 85,
      roads: 185,
      hospitals: 15,
      jobs: 24000,
      investment: "190 مليار جنيه"
    },
    achievements: [
      { year: 2019, text: "مشروع تطوير بحيرة قارون", icon: "🏞️", category: "بيئة" },
      { year: 2021, text: "إنشاء طريق الفيوم - الوادي الجديد", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "تطوير المناطق الأثرية (قصر قارون، وادي الريان)", icon: "🏛️", category: "سياحة" },
      { year: 2022, text: "مشروع تحسين مياه الشرب", icon: "💧", category: "مرافق" }
    ],
    timeline: [
      { year: 2019, text: "بدء تطوير البحيرة" },
      { year: 2021, text: "إنشاء الطرق" },
      { year: 2023, text: "تطوير المناطق الأثرية" }
    ]
  },

  beniSuef: {
    name: "بني سويف",
    nameEn: "Beni Suef",
    desc: "قلب مصر والصناعات الثقيلة",
    stats: {
      projects: 108,
      roads: 220,
      hospitals: 18,
      jobs: 32000,
      investment: "270 مليار جنيه"
    },
    achievements: [
      { year: 2018, text: "إنشاء مجمع مصانع الأسمنت والأسمدة", icon: "🏭", category: "صناعة" },
      { year: 2020, text: "تطوير طريق بني سويف - المنيا", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "مشروع الصرف الصحي لمدينة بني سويف الجديدة", icon: "💧", category: "مرافق" },
      { year: 2021, text: "توسعة مستشفى بني سويف العام", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2018, text: "إنشاء المجمع الصناعي" },
      { year: 2020, text: "تطوير الطرق" },
      { year: 2022, text: "تحسين خدمات الصرف الصحي" }
    ]
  },

  minya: {
    name: "المنيا",
    nameEn: "Minya",
    desc: "عروس الصعيد",
    stats: {
      projects: 116,
      roads: 255,
      hospitals: 21,
      jobs: 35000,
      investment: "310 مليار جنيه"
    },
    achievements: [
      { year: 2019, text: "تطوير الطريق الصحراوي الشرقي", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "إنشاء جامعة المنيا التكنولوجية", icon: "🎓", category: "تعليم" },
      { year: 2023, text: "مشروع استصلاح الأراضي بغرب المنيا", icon: "🌾", category: "زراعة" },
      { year: 2022, text: "توسعة مستشفى المنيا الجامعي", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2019, text: "تطوير الطرق الصحراوية" },
      { year: 2021, text: "إنشاء الجامعة التكنولوجية" },
      { year: 2023, text: "مشاريع الاستصلاح" }
    ]
  },

  asyut: {
    name: "أسيوط",
    nameEn: "Asyut",
    desc: "عاصمة الصعيد وقلبه النابض",
    stats: {
      projects: 122,
      roads: 245,
      hospitals: 22,
      jobs: 38000,
      investment: "330 مليار جنيه"
    },
    achievements: [
      { year: 2017, text: "إنشاء سد أسيوط الجديد", icon: "💧", category: "ري" },
      { year: 2020, text: "تطوير طريق أسيوط - سوهاج", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "مشروع الصرف الصحي لمدينة أسيوط الجديدة", icon: "💧", category: "مرافق" },
      { year: 2021, text: "توسعة مستشفى أسيوط الجامعي", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2017, text: "إنشاء السد الجديد" },
      { year: 2020, text: "تطوير الطرق" },
      { year: 2022, text: "تحسين خدمات الصرف الصحي" }
    ]
  },

  sohag: {
    name: "سوهاج",
    nameEn: "Sohag",
    desc: "أرض الأجداد والتاريخ العريق",
    stats: {
      projects: 104,
      roads: 235,
      hospitals: 19,
      jobs: 31000,
      investment: "290 مليار جنيه"
    },
    achievements: [
      { year: 2018, text: "إنشاء جامعة سوهاج التكنولوجية", icon: "🎓", category: "تعليم" },
      { year: 2020, text: "افتتاح المتحف القومي بسوهاج", icon: "🏛️", category: "سياحة" },
      { year: 2023, text: "تطوير طريق سوهاج - قنا", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "توسعة مستشفى سوهاج الجامعي", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2018, text: "إنشاء الجامعة التكنولوجية" },
      { year: 2020, text: "افتتاح المتحف القومي" },
      { year: 2023, text: "تطوير الطرق" }
    ]
  },

  qena: {
    name: "قنا",
    nameEn: "Qena",
    desc: "أرض المعابد والآثار",
    stats: {
      projects: 96,
      roads: 210,
      hospitals: 17,
      jobs: 27000,
      investment: "250 مليار جنيه"
    },
    achievements: [
      { year: 2019, text: "تطوير طريق قنا - الأقصر", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "إنشاء محطة تحلية مياه بمدينة قنا", icon: "💧", category: "مرافق" },
      { year: 2023, text: "مشروع تحسين الري في الأراضي الزراعية", icon: "🌾", category: "زراعة" },
      { year: 2022, text: "توسعة مستشفى قنا العام", icon: "🏥", category: "صحة" }
    ],
    timeline: [
      { year: 2019, text: "تطوير الطرق" },
      { year: 2021, text: "إنشاء محطة التحلية" },
      { year: 2023, text: "تحسين شبكات الري" }
    ]
  },

  luxor: {
    name: "الأقصر",
    nameEn: "Luxor",
    desc: "أكبر متحف مفتوح في العالم",
    stats: {
      projects: 128,
      roads: 195,
      hospitals: 14,
      jobs: 46000,
      investment: "420 مليار جنيه"
    },
    achievements: [
      { year: 2021, text: "تدشين طريق الكباش", icon: "🏛️", category: "سياحة" },
      { year: 2022, text: "افتتاح متحف الأقصر بعد تطويره", icon: "🏛️", category: "سياحة" },
      { year: 2023, text: "مشروع تطوير الممرات السياحية", icon: "🚶", category: "سياحة" },
      { year: 2020, text: "تحديث مطار الأقصر الدولي", icon: "✈️", category: "طيران" }
    ],
    timeline: [
      { year: 2021, text: "تدشين طريق الكباش" },
      { year: 2022, text: "افتتاح المتحف المطور" },
      { year: 2023, text: "تطوير البنية التحتية السياحية" }
    ]
  },

  aswan: {
    name: "أسوان",
    nameEn: "Aswan",
    desc: "بوابة مصر الجنوبية ودرة النيل",
    stats: {
      projects: 142,
      roads: 230,
      hospitals: 16,
      jobs: 39000,
      investment: "360 مليار جنيه"
    },
    achievements: [
      { year: 2018, text: "إنشاء أكبر محطة طاقة شمسية في بنبان", icon: "☀️", category: "طاقة" },
      { year: 2020, text: "تطوير طريق أسوان - أبو سمبل", icon: "🛣️", category: "طرق" },
      { year: 2022, text: "مشروع المتحف النوبي وتطوير المنطقة", icon: "🏛️", category: "سياحة" },
      { year: 2021, text: "توسعة مطار أسوان الدولي", icon: "✈️", category: "طيران" }
    ],
    timeline: [
      { year: 2018, text: "بدء محطة الطاقة الشمسية" },
      { year: 2020, text: "تطوير الطرق" },
      { year: 2022, text: "تطوير المناطق السياحية" }
    ]
  },

  redSea: {
    name: "البحر الأحمر",
    nameEn: "Red Sea",
    desc: "عاصمة السياحة البحرية والغوص",
    stats: {
      projects: 158,
      roads: 285,
      hospitals: 13,
      jobs: 68000,
      investment: "520 مليار جنيه"
    },
    achievements: [
      { year: 2023, text: "افتتاح طريق سفاجا - القصير بتكلفة 4.5 مليار جنيه", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "تطوير ميناء الغردقة السياحي", icon: "⚓", category: "موانئ" },
      { year: 2022, text: "إنشاء منتجعات سياحية جديدة", icon: "🏨", category: "سياحة" },
      { year: 2020, text: "مشروع تحلية مياه البحر", icon: "💧", category: "مرافق" }
    ],
    timeline: [
      { year: 2023, text: "افتتاح طريق سفاجا - القصير" },
      { year: 2021, text: "تطوير الموانئ السياحية" },
      { year: 2022, text: "إنشاء المنتجعات الجديدة" }
    ]
  },

  newValley: {
    name: "الوادي الجديد",
    nameEn: "New Valley",
    desc: "أكبر محافظات مصر مساحة ومستقبل الزراعة",
    stats: {
      projects: 165,
      roads: 420,
      hospitals: 12,
      jobs: 25000,
      investment: "450 مليار جنيه"
    },
    achievements: [
      { year: 2016, text: "مشروع استصلاح المليون ونصف فدان", icon: "🌾", category: "زراعة" },
      { year: 2020, text: "إنشاء طريق الداخلة - الفرافرة", icon: "🛣️", category: "طرق" },
      { year: 2023, text: "مشروع تحلية مياه الآبار الجوفية", icon: "💧", category: "مرافق" },
      { year: 2021, text: "تطوير مدينة الخارجة الجديدة", icon: "🏙️", category: "إسكان" }
    ],
    timeline: [
      { year: 2016, text: "بدء مشروع الاستصلاح العملاق" },
      { year: 2020, text: "إنشاء الطرق الصحراوية" },
      { year: 2023, text: "تطوير المدن الجديدة" }
    ]
  },

  matruh: {
    name: "مطروح",
    nameEn: "Matrouh",
    desc: "ريفيرا مصر وشواطئها الذهبية",
    stats: {
      projects: 112,
      roads: 295,
      hospitals: 14,
      jobs: 34000,
      investment: "320 مليار جنيه"
    },
    achievements: [
      { year: 2022, text: "افتتاح الطريق الساحلي الشمالي الغربي (مطروح - السلوم)", icon: "🛣️", category: "طرق" },
      { year: 2021, text: "تطوير مدينة العلمين الجديدة", icon: "🏙️", category: "إسكان" },
      { year: 2023, text: "مشروع تحسين خدمات السياحة", icon: "🏨", category: "سياحة" },
      { year: 2020, text: "توسعة مطار مرسي مطروح", icon: "✈️", category: "طيران" }
    ],
    timeline: [
      { year: 2022, text: "افتتاح الطريق الساحلي" },
      { year: 2021, text: "بدء تطوير العلمين الجديدة" },
      { year: 2023, text: "تحسين البنية التحتية السياحية" }
    ]
  }
};