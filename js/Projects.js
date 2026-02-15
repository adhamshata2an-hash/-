// projects.js - النسخة المبسطة

// بيانات المشروعات
const PROJECTS = [
    {
        id: 1,
        title: "محور المشير بالتجمع الخامس",
        governorate: "cairo",
        sector: "infra",
        description: "محور مروري بطول 12 كم يربط التجمع الخامس بالطريق الدائري",
        year: 2023,
        investment: 4500,
        jobs: 12000
    },
    {
        id: 2,
        title: "الخط الثالث لمترو الأنفاق",
        governorate: "cairo",
        sector: "transport",
        description: "توسعة الخط الثالث لتشمل 12 محطة جديدة",
        year: 2022,
        investment: 38000,
        jobs: 25000
    },
    {
        id: 3,
        title: "المدينة الطبية بالمنصورة",
        governorate: "dakahlia",
        sector: "health",
        description: "أكبر مجمع طبي تعليمي في الدلتا",
        year: 2021,
        investment: 2800,
        jobs: 5000
    }
];

// عندما يتم تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('صفحة المشروعات جاهزة');
    
    // تعبئة المحافظات في الفلتر
    populateGovernorates();
    
    // عرض المشروعات
    renderProjects(PROJECTS);
    
    // إضافة الأحداث
    setupEventListeners();
    
    // حساب الإحصائيات
    calculateStats();
});

// تعبئة قائمة المحافظات
function populateGovernorates() {
    const select = document.getElementById('govFilter');
    
    // إضافة خيار لكل محافظة
    for (const key in GOVERNORATES) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = GOVERNORATES[key].name;
        select.appendChild(option);
    }
}

// عرض المشروعات
function renderProjects(projects) {
    const container = document.getElementById('projectsContainer');
    
    if (projects.length === 0) {
        container.innerHTML = '<div class="no-projects">لا توجد مشروعات</div>';
        return;
    }
    
    container.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                ${getProjectIcon(project.sector)}
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <div class="project-location">
                    📍 ${GOVERNORATES[project.governorate]?.name || project.governorate}
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-stats">
                    <div class="stat-item">
                        <div class="stat-value">${formatNumber(project.investment)}</div>
                        <div class="stat-label">مليون جنيه</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${formatNumber(project.jobs)}</div>
                        <div class="stat-label">فرصة عمل</div>
                    </div>
                </div>
                <div class="project-footer">
                    <span class="project-year">${project.year}</span>
                    <button class="view-project" onclick="viewProject(${project.id})">
                        👁️ عرض التفاصيل
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// الحصول على أيقونة المشروع
function getProjectIcon(sector) {
    const icons = {
        'health': '🏥',
        'education': '🎓',
        'infra': '🛣️',
        'transport': '🚇',
        'tourism': '🏛️',
        'housing': '🏠'
    };
    return icons[sector] || '🏗️';
}

// تنسيق الأرقام
function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + ' ألف';
    }
    return num;
}

// إعداد الأحداث
function setupEventListeners() {
    // فلترة حسب القطاع
    document.getElementById('sectorFilter').addEventListener('change', filterProjects);
    
    // فلترة حسب المحافظة
    document.getElementById('govFilter').addEventListener('change', filterProjects);
    
    // إعادة الضبط
    document.getElementById('resetFilters')?.addEventListener('click', resetFilters);
    
    // الفلاتر السريعة
    document.querySelectorAll('.quick-filter').forEach(btn => {
        btn.addEventListener('click', function() {
            // إزالة النشط من جميع الأزرار
            document.querySelectorAll('.quick-filter').forEach(b => b.classList.remove('active'));
            // إضافة النشط للزر المضغوط
            this.classList.add('active');
            
            // تطبيق الفلتر
            const sector = this.dataset.filter;
            filterBySector(sector);
        });
    });
}

// فلترة المشروعات
function filterProjects() {
    const sector = document.getElementById('sectorFilter').value;
    const governorate = document.getElementById('govFilter').value;
    
    let filtered = PROJECTS;
    
    if (sector !== 'all') {
        filtered = filtered.filter(p => p.sector === sector);
    }
    
    if (governorate !== 'all') {
        filtered = filtered.filter(p => p.governorate === governorate);
    }
    
    renderProjects(filtered);
}

// فلترة حسب القطاع
function filterBySector(sector) {
    if (sector === 'all') {
        renderProjects(PROJECTS);
    } else {
        const filtered = PROJECTS.filter(p => p.sector === sector);
        renderProjects(filtered);
    }
}

// إعادة الضبط
function resetFilters() {
    document.getElementById('sectorFilter').value = 'all';
    document.getElementById('govFilter').value = 'all';
    document.querySelectorAll('.quick-filter').forEach(b => b.classList.remove('active'));
    document.querySelector('.quick-filter[data-filter="all"]').classList.add('active');
    renderProjects(PROJECTS);
}

// حساب الإحصائيات
function calculateStats() {
    const totalProjects = PROJECTS.length;
    const totalInvestment = PROJECTS.reduce((sum, p) => sum + p.investment, 0);
    const totalJobs = PROJECTS.reduce((sum, p) => sum + p.jobs, 0);
    
    // تحديث الأرقام
    document.getElementById('totalProjects').textContent = totalProjects;
    document.getElementById('totalInvestment').textContent = (totalInvestment / 1000).toFixed(0);
    document.getElementById('totalJobs').textContent = formatNumber(totalJobs);
}

// عرض تفاصيل المشروع
function viewProject(id) {
    const project = PROJECTS.find(p => p.id === id);
    if (project) {
        alert(`تفاصيل المشروع:\n\n${project.title}\n\n${project.description}\n\nالاستثمار: ${project.investment} مليون جنيه\nفرص العمل: ${project.jobs}`);
    }
}