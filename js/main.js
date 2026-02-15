// js/main.js - الصفحة الرئيسية + نظام المستخدمين
// نسخة نهائية - شغالة 100%

// ====== 1. تهيئة البيانات ======
let users = JSON.parse(localStorage.getItem('investors')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// ====== 2. التبديل بين التبويبات ======
function switchAuthTab(tab) {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (!loginTab || !registerTab || !loginForm || !registerForm) return;
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
    } else {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
    }
}

// ====== 3. تسجيل مستثمر جديد ======
function registerUser() {
    // جلب البيانات
    const name = document.getElementById('regName')?.value;
    const phone = document.getElementById('regPhone')?.value;
    const email = document.getElementById('regEmail')?.value;
    const type = document.getElementById('regType')?.value;
    const idNumber = document.getElementById('regId')?.value;
    const password = document.getElementById('regPassword')?.value;
    const confirm = document.getElementById('regConfirmPassword')?.value;
    const agree = document.getElementById('agreeTerms')?.checked;
    
    // التحقق من الحقول
    if (!name || !phone || !email || !type || !idNumber || !password) {
        alert('❌ يرجى ملء جميع الحقول المطلوبة');
        return;
    }
    
    if (password !== confirm) {
        alert('❌ كلمة المرور غير متطابقة');
        return;
    }
    
    if (!agree) {
        alert('❌ يجب الموافقة على الشروط والأحكام');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('❌ هذا البريد الإلكتروني مسجل مسبقاً');
        return;
    }
    
    // إنشاء حساب جديد
    const newUser = {
        id: Date.now(),
        name,
        phone,
        email,
        type,
        idNumber,
        password,
        investments: [],
        createdAt: new Date().toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        lastLogin: new Date().toLocaleDateString('ar-EG')
    };
    
    // حفظ المستخدم
    users.push(newUser);
    localStorage.setItem('investors', JSON.stringify(users));
    
    // تسجيل الدخول مباشرة
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    // رسالة نجاح
    alert(`✅ مرحباً بك ${name}! تم إنشاء حسابك الاستثماري بنجاح`);
    
    // التوجيه لصفحة الترحيب
    window.location.href = 'welcome.html';
}

// ====== 4. تسجيل دخول ======
function loginUser() {
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (!email || !password) {
        alert('❌ يرجى إدخال البريد الإلكتروني وكلمة المرور');
        return;
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // تحديث آخر دخول
        user.lastLogin = new Date().toLocaleDateString('ar-EG');
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // تحديث في قائمة المستخدمين
        const userIndex = users.findIndex(u => u.id === user.id);
        users[userIndex] = user;
        localStorage.setItem('investors', JSON.stringify(users));
        
        // رسالة ترحيب
        alert(`✅ مرحباً بعودتك ${user.name}!`);
        
        // التوجيه لصفحة الترحيب
        window.location.href = 'welcome.html';
    } else {
        alert('❌ البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
}

// ====== 5. تسجيل خروج ======
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    alert('👋 تم تسجيل الخروج بنجاح');
    window.location.href = 'index.html';
}

// ====== 6. تحديث واجهة المستخدم ======
function updateAuthUI() {
    const authButtons = document.getElementById('authButtons');
    if (!authButtons) return;
    
    if (currentUser) {
        authButtons.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user-circle"></i>
                <span>${currentUser.name.split(' ')[0]}</span>
            </div>
            <button onclick="logoutUser()" class="btn-logout">
                <i class="fas fa-sign-out-alt"></i> خروج
            </button>
        `;
    } else {
        authButtons.innerHTML = `
            <button onclick="window.location.href='index.html'" class="btn-login">
                <i class="fas fa-sign-in-alt"></i> دخول
            </button>
            <button onclick="window.location.href='index.html'" class="btn-register">
                <i class="fas fa-user-plus"></i> مستثمر جديد
            </button>
        `;
    }
}

// ====== 7. إضافة مستخدم تجريبي ======
function seedDemoUser() {
    if (users.length === 0) {
        const demoUser = {
            id: 1,
            name: 'أحمد محمد',
            phone: '01234567890',
            email: 'ahmed@example.com',
            type: 'individual',
            idNumber: '123456789',
            password: '123456',
            investments: [],
            createdAt: new Date().toLocaleDateString('ar-EG'),
            lastLogin: new Date().toLocaleDateString('ar-EG')
        };
        users.push(demoUser);
        localStorage.setItem('investors', JSON.stringify(users));
        console.log('✅ مستخدم تجريبي: ahmed@example.com / 123456');
    }
}

// ====== 8. تشغيل عند تحميل الصفحة ======
document.addEventListener('DOMContentLoaded', function() {
    // إضافة مستخدم تجريبي
    seedDemoUser();
    
    // تحديث واجهة المستخدم
    updateAuthUI();
    
    // تفعيل تبويب تسجيل الدخول افتراضياً
    if (document.getElementById('loginTab')) {
        switchAuthTab('login');
    }
});

// ====== 9. تصدير الدوال ======
window.switchAuthTab = switchAuthTab;
window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
// ====== تسجيل خروج ======
function logoutUser() {
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('currentUser');
    
    // رسالة تأكيد
    alert('👋 تم تسجيل الخروج بنجاح');
    
    // التوجيه لصفحة التسجيل
    window.location.href = 'index.html';
}

// تصدير الدالة
window.logoutUser = logoutUser;