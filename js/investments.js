// js/investments.js - كود صفحة الفرص الاستثمارية

// ====== تهيئة الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
    populateGovernorates();
    updateUserMenu();
    
    // إضافة مستمعي الأحداث للفلاتر
    document.getElementById('governorateFilter').addEventListener('change', filterProjects);
    document.getElementById('sectorFilter').addEventListener('change', filterProjects);
    document.getElementById('sortFilter').addEventListener('change', filterProjects);
});

// ====== تحميل المشاريع ======
function loadProjects() {
    const grid = document.getElementById('investmentsGrid');
    const spinner = document.getElementById('loadingSpinner');
    
    spinner.style.display = 'block';
    
    setTimeout(() => {
        spinner.style.display = 'none';
        displayProjects(PROJECTS);
    }, 500);
}

// ====== عرض المشاريع ======
function displayProjects(projects) {
    const grid = document.getElementById('investmentsGrid');
    
    if (projects.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>لا توجد نتائج</h3>
                <p>جرب تغيير الفلاتر للعثور على فرص أخرى</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = projects.map(project => `
        <div class="investment-card">
            <div class="card-header">
                <div class="project-icon">${project.image || '🏗️'}</div>
                <span class="project-status">${project.status || 'متاح'}</span>
            </div>
            <div class="card-body">
                <h3 class="project-title">${project.title}</h3>
                <div class="project-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${project.governorate}</span>
                    <span><i class="fas fa-tag"></i> ${project.sector}</span>
                </div>
                <p class="project-description">${project.description}</p>
                
                <div class="investment-stats">
                    <div class="stat">
                        <span class="stat-label">حجم الاستثمار</span>
                        <span class="stat-value">${formatInvestment(project.investment)} <small>مليون</small></span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">المدة</span>
                        <span class="stat-value">${project.duration}</span>
                    </div>
                    <div class="roi-badge">${project.roi}</div>
                </div>
            </div>
            <div class="card-footer">
                <div class="min-investment">
                    <span>الحد الأدنى</span>
                    <span>${formatInvestment(project.minInvestment)} مليون</span>
                </div>
                <button class="view-details" onclick="viewProjectDetails(${project.id})">
                    <i class="fas fa-eye"></i>
                    عرض التفاصيل
                </button>
            </div>
        </div>
    `).join('');
}

// ====== تنسيق حجم الاستثمار ======
function formatInvestment(value) {
    return (value / 1000000).toFixed(0);
}

// ====== تعبئة قائمة المحافظات ======
function populateGovernorates() {
    const select = document.getElementById('governorateFilter');
    const governorates = [...new Set(PROJECTS.map(p => p.governorate))].sort();
    
    governorates.forEach(gov => {
        const option = document.createElement('option');
        option.value = gov;
        option.textContent = gov;
        select.appendChild(option);
    });
}

// ====== فلترة المشاريع ======
function filterProjects() {
    const governorate = document.getElementById('governorateFilter').value;
    const sector = document.getElementById('sectorFilter').value;
    const sort = document.getElementById('sortFilter').value;
    
    let filtered = PROJECTS;
    
    if (governorate !== 'all') {
        filtered = filtered.filter(p => p.governorate === governorate);
    }
    
    if (sector !== 'all') {
        filtered = filtered.filter(p => p.sector === sector);
    }
    
    // ترتيب
    if (sort === 'roi') {
        filtered = [...filtered].sort((a, b) => {
            const roiA = parseInt(a.roi) || 0;
            const roiB = parseInt(b.roi) || 0;
            return roiB - roiA;
        });
    } else if (sort === 'investment') {
        filtered = [...filtered].sort((a, b) => b.investment - a.investment);
    } else if (sort === 'min') {
        filtered = [...filtered].sort((a, b) => a.minInvestment - b.minInvestment);
    }
    
    displayProjects(filtered);
}

// ====== إعادة ضبط الفلاتر ======
function resetFilters() {
    document.getElementById('governorateFilter').value = 'all';
    document.getElementById('sectorFilter').value = 'all';
    document.getElementById('sortFilter').value = 'default';
    displayProjects(PROJECTS);
}

// ====== عرض تفاصيل المشروع ======
function viewProjectDetails(id) {
    window.location.href = `project-details.html?id=${id}`;
}


// ====== تحديث قائمة المستخدم ======
function updateUserMenu() {
    const userMenu = document.getElementById('userMenu');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (currentUser) {
        userMenu.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user-circle"></i>
                <span>${currentUser.name.split(' ')[0]}</span>
            </div>
            <button onclick="logoutUser()" class="btn-logout">
                <i class="fas fa-sign-out-alt"></i>
                خروج
            </button>
        `;
    } else {
        userMenu.innerHTML = `
            <a href="index.html" class="btn-login">
                <i class="fas fa-sign-in-alt"></i>
                دخول
            </a>
        `;
    }
}

// ====== تسجيل خروج ======
function logoutUser() {
    localStorage.removeItem('currentUser');
    alert('👋 تم تسجيل الخروج بنجاح');
    window.location.href = 'index.html';
}