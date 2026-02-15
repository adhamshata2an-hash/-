// js/project-details.js - كود صفحة تفاصيل المشروع مع الملفات
// نسخة نهائية مبسطة

// ====== تهيئة الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    // جلب ID المشروع من الرابط
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = parseInt(urlParams.get('id'));
    
    if (!projectId) {
        window.location.href = 'investments.html';
        return;
    }
    
    // البحث عن المشروع
    const project = PROJECTS.find(p => p.id === projectId);
    
    if (!project) {
        window.location.href = 'investments.html';
        return;
    }
    
    // عرض بيانات المشروع
    displayProjectDetails(project);
    
    // تحديث قائمة المستخدم
    updateUserMenu();
});

// ====== عرض تفاصيل المشروع ======
function displayProjectDetails(project) {
    const container = document.getElementById('projectContent');
    
    container.innerHTML = `
        <!-- رأس المشروع -->
        <div class="project-header">
            <div class="header-content">
                <div class="project-big-icon">${project.image || '🏗️'}</div>
                <div class="header-text">
                    <h1>${project.title}</h1>
                    <div class="header-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${project.governorate}</span>
                        <span><i class="fas fa-tag"></i> ${project.sector} - ${project.subSector || project.sector}</span>
                    </div>
                    <span class="status-badge">${project.status || 'متاح للاستثمار'}</span>
                </div>
            </div>
        </div>
        
        <!-- بطاقات الإحصائيات -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-coins"></i></div>
                <h3>${formatInvestment(project.investment)}</h3>
                <p>مليون جنيه إجمالي الاستثمار</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-percent"></i></div>
                <h3>${project.roi}</h3>
                <p>العائد المتوقع سنوياً</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-clock"></i></div>
                <h3>${project.duration}</h3>
                <p>مدة المشروع</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-users"></i></div>
                <h3>${formatInvestment(project.minInvestment)}</h3>
                <p>الحد الأدنى للاستثمار</p>
            </div>
        </div>
        
        <!-- محتوى منتصف الصفحة -->
        <div class="project-middle">
            <div class="project-description-section">
                <h2><i class="fas fa-info-circle"></i> نبذة عن المشروع</h2>
                <p>${project.description}</p>
                <p>${project.details || 'فرصة استثمارية متميزة في أحد المشروعات القومية المصرية.'}</p>
                
                <h2><i class="fas fa-star"></i> مميزات الاستثمار</h2>
                <ul class="highlights-list">
                    <li><i class="fas fa-check-circle"></i> موقع استراتيجي في قلب ${project.governorate}</li>
                    <li><i class="fas fa-check-circle"></i> دعم كامل من ${project.supervisor || 'الجهات الحكومية'}</li>
                    <li><i class="fas fa-check-circle"></i> عائد استثمار ${project.roi} سنوياً</li>
                    <li><i class="fas fa-check-circle"></i> مدة المشروع ${project.duration}</li>
                    <li><i class="fas fa-check-circle"></i> إمكانية البدء بـ ${formatInvestment(project.minInvestment)} مليون جنيه</li>
                </ul>
            </div>
            
            <div class="project-sidebar">
                <div class="sidebar-item">
                    <i class="fas fa-building"></i>
                    <div>
                        <span>جهة الإشراف</span>
                        <span>${project.supervisor || 'وزارة معنية'}</span>
                    </div>
                </div>
                <div class="sidebar-item">
                    <i class="fas fa-calendar-alt"></i>
                    <div>
                        <span>تاريخ البدء المتوقع</span>
                        <span>فوري</span>
                    </div>
                </div>
                <div class="sidebar-item">
                    <i class="fas fa-hand-holding-usd"></i>
                    <div>
                        <span>طريقة الاستثمار</span>
                        <span>تملك / شراكة</span>
                    </div>
                </div>
                <div class="sidebar-item">
                    <i class="fas fa-file-contract"></i>
                    <div>
                        <span>المستندات المطلوبة</span>
                        <span>بطاقة ضريبية - سجل تجاري</span>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- قسم الاستثمار -->
        <div class="investment-section">
            <div class="investment-box">
                <h2>${project.title}</h2>
                <p>فرصة استثمارية متميزة بإشراف ${project.supervisor || 'الجهات الحكومية'}</p>
                
                <div class="investment-details">
                    <div class="investment-detail">
                        <span class="label">إجمالي الاستثمار</span>
                        <span class="value">${formatInvestment(project.investment)} <small>مليون</small></span>
                    </div>
                    <div class="investment-detail">
                        <span class="label">العائد المتوقع</span>
                        <span class="value">${project.roi}</span>
                    </div>
                    <div class="investment-detail">
                        <span class="label">الحد الأدنى</span>
                        <span class="value">${formatInvestment(project.minInvestment)} <small>مليون</small></span>
                    </div>
                </div>
                
                <button class="btn-invest" onclick="requestInvestment(${project.id})">
                    <i class="fas fa-hand-holding-usd"></i>
                    طلب استثمار
                </button>
            </div>
        </div>
        
        <!-- ===== قسم المستندات والملفات ===== -->
        <div class="documents-section">
            <h2><i class="fas fa-file-alt"></i> المستندات والملفات</h2>
            <div class="documents-grid">
                ${project.files ? `
                    <!-- دراسة الجدوى - تفتح في نافذة جديدة -->
                    <div class="document-card" onclick="openFile('${project.files.feasibility}')">
                        <i class="fas fa-file-pdf"></i>
                        <div class="document-info">
                            <span>دراسة الجدوى</span>
                            <span>PDF • 2.5 MB</span>
                        </div>
                    </div>
                    
                    <!-- البيانات المالية - تتحمل -->
                    <div class="document-card" onclick="downloadFile('${project.files.financial}', 'البيانات-المالية-${project.id}.xlsx')">
                        <i class="fas fa-file-excel"></i>
                        <div class="document-info">
                            <span>البيانات المالية</span>
                            <span>Excel • 1.8 MB</span>
                        </div>
                    </div>
                    
                    <!-- صور المشروع - تتحمل -->
                    <div class="document-card" onclick="downloadFile('${project.files.images}', 'صور-المشروع-${project.id}.zip')">
                        <i class="fas fa-file-image"></i>
                        <div class="document-info">
                            <span>صور المشروع</span>
                            <span>ZIP • 5.2 MB</span>
                        </div>
                    </div>
                ` : `
                    <p class="no-files">لا توجد مستندات متاحة حالياً</p>
                `}
            </div>
        </div>
    `;
}

// ====== دوال التعامل مع الملفات ======

// فتح ملف PDF في نافذة جديدة
function openFile(url) {
    if (!url) {
        alert('❌ الملف غير متاح حالياً');
        return;
    }
    window.open(url, '_blank');
}

// تحميل ملف (Excel, Zip, إلخ)
function downloadFile(url, filename) {
    if (!url) {
        alert('❌ الملف غير متاح حالياً');
        return;
    }
    
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ====== دوال مساعدة ======
function formatInvestment(value) {
    return (value / 1000000).toFixed(0);
}

// ====== طلب استثمار ======
function requestInvestment(projectId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('❌ يرجى تسجيل الدخول أولاً');
        window.location.href = 'index.html';
        return;
    }
    
    const project = PROJECTS.find(p => p.id === projectId);
    
    const confirmMessage = `هل أنت متأكد من رغبتك في الاستثمار في مشروع "${project.title}"؟`;
    
    if (confirm(confirmMessage)) {
        // حفظ الطلب في localStorage
        const requests = JSON.parse(localStorage.getItem('investmentRequests')) || [];
        requests.push({
            id: Date.now(),
            userId: currentUser.id,
            userName: currentUser.name,
            projectId: project.id,
            projectTitle: project.title,
            date: new Date().toLocaleDateString('ar-EG'),
            status: 'قيد المراجعة'
        });
        localStorage.setItem('investmentRequests', JSON.stringify(requests));
        
        alert('✅ تم استلام طلبك بنجاح! سنتواصل معك قريباً');
    }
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

// ====== تصدير الدوال ======
window.openFile = openFile;
window.downloadFile = downloadFile;
window.requestInvestment = requestInvestment;
window.logoutUser = logoutUser;