// js/welcome.js - صفحة الترحيب بالمستثمر
// نسخة نهائية - شغالة 100%

// ====== 1. تهيئة الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من تسجيل الدخول
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        // لو مش مسجل دخول، ارجع لصفحة التسجيل
        window.location.href = 'index.html';
        return;
    }
    
    // عرض بيانات المستخدم
    displayUserInfo(currentUser);
    
    // تحديث واجهة المستخدم
    updateUserMenu(currentUser);
    
    // عرض آخر المشاريع
    loadLatestProjects();
    
    // تحديث عدد المستثمرين
    updateInvestorsCount();
});

// ====== 2. عرض معلومات المستخدم ======
function displayUserInfo(user) {
    // رسالة الترحيب
    const welcomeMessage = document.getElementById('welcomeMessage');
    if (welcomeMessage) {
        welcomeMessage.innerHTML = `مرحباً بك، ${user.name.split(' ')[0]} 👋`;
    }
    
    // نص إضافي حسب نوع المستثمر
    const investorSubtext = document.getElementById('investorSubtext');
    if (investorSubtext) {
        investorSubtext.innerHTML = `نحن سعداء بانضمامك إلى عائلة مستثمري مشروعات مصر القومية`;
    }
    
    // نوع المستثمر
    const investorType = document.getElementById('investorType');
    if (investorType) {
        const typeText = getInvestorTypeText(user.type);
        investorType.innerHTML = `<i class="fas fa-user-tie"></i> ${typeText}`;
    }
}

// ====== 3. تحديث قائمة المستخدم ======
function updateUserMenu(user) {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user-circle"></i>
                <span>${user.name.split(' ')[0]}</span>
            </div>
            <button onclick="logoutUser()" class="btn-logout">
                <i class="fas fa-sign-out-alt"></i>
                خروج
            </button>
        `;
    }
}

// ====== 4. جلب نص نوع المستثمر ======
function getInvestorTypeText(type) {
    const types = {
        'individual': 'مستثمر فردي',
        'company': 'شركة',
        'fund': 'صندوق استثماري'
    };
    return types[type] || 'مستثمر';
}

// ====== 5. عرض أحدث المشاريع ======
function loadLatestProjects() {
    const container = document.getElementById('latestProjects');
    if (!container) return;
    
    // التحقق من وجود بيانات المشاريع
    if (typeof INVESTMENT_PROJECTS === 'undefined') {
        container.innerHTML = '<p style="color: var(--text-light);">جاري تحميل المشاريع...</p>';
        return;
    }
    
    // أخذ أول 4 مشاريع فقط
    const latest = INVESTMENT_PROJECTS.slice(0, 4);
    
    if (latest.length === 0) {
        container.innerHTML = '<p style="color: var(--text-light);">لا توجد مشاريع حالياً</p>';
        return;
    }
    
    // عرض المشاريع
    container.innerHTML = latest.map(project => `
        <a href="Projects.html?project=${project.id}" class="project-mini-card">
            <div class="project-mini-icon">${project.image || '🏗️'}</div>
            <h4>${project.title}</h4>
            <div class="project-mini-location">
                <i class="fas fa-map-marker-alt"></i>
                ${project.governorate}
            </div>
            <span class="project-mini-roi">${project.roi} عائد</span>
        </a>
    `).join('');
}

// ====== 6. تحديث عدد المستثمرين ======
function updateInvestorsCount() {
    const countElement = document.getElementById('investorsCount');
    if (!countElement) return;
    
    // جلب عدد المستثمرين من localStorage
    const users = JSON.parse(localStorage.getItem('investors')) || [];
    const count = users.length || 125; // 125 كرقم افتراضي
    
    // تنسيق الرقم
    countElement.innerHTML = count.toLocaleString('ar-EG');
}

// ====== 7. تسجيل الخروج ======
function logoutUser() {
    localStorage.removeItem('currentUser');
    alert('👋 تم تسجيل الخروج بنجاح');
    window.location.href = 'index.html';
}

// ====== 8. تصدير الدوال ======
window.logoutUser = logoutUser;
// ====== تسجيل خروج ======
function logoutUser() {
    // حذف بيانات المستخدم
    localStorage.removeItem('currentUser');
    
    // رسالة تأكيد
    alert('👋 تم تسجيل الخروج بنجاح');
    
    // التوجيه لصفحة التسجيل
    window.location.href = 'index.html';
}

// تصدير الدالة
window.logoutUser = logoutUser;