// governorate.js - النسخة الجميلة

const urlParams = new URLSearchParams(window.location.search);
const govKey = urlParams.get("gov");

if (!govKey || !GOVERNORATES[govKey]) {
    document.body.innerHTML = showErrorPage();
    throw new Error("المحافظة غير موجودة");
}

const gov = GOVERNORATES[govKey];

// === 1. تنسيقات CSS الفخمة ===
function addBeautifulStyles() {
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --primary-color: #1a237e;
            --secondary-color: #3949ab;
            --accent-color: #ff5722;
            --light-color: #f8f9fa;
            --dark-color: #2c3e50;
            --success-color: #4caf50;
            --warning-color: #ff9800;
            --info-color: #00acc1;
            --border-radius: 16px;
            --box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            --box-shadow-hover: 0 15px 40px rgba(0, 0, 0, 0.12);
            --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Cairo', sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
            color: var(--dark-color);
            line-height: 1.6;
            min-height: 100vh;
            padding: 20px;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        
        /* ===== الهيدر الفخم ===== */
        .hero {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 4rem 2rem;
            text-align: center;
            border-radius: var(--border-radius);
            margin-bottom: 3rem;
            position: relative;
            overflow: hidden;
            box-shadow: var(--box-shadow);
        }
        
        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,0 L100,0 L100,100 Z" fill="white" opacity="0.05"/></svg>');
            background-size: cover;
        }
        
        .hero-content {
            position: relative;
            z-index: 2;
        }
        
        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .hero-description {
            font-size: 1.3rem;
            opacity: 0.9;
            max-width: 800px;
            margin: 0 auto;
        }
        
        /* ===== الإحصائيات الجميلة ===== */
        .stats-section {
            margin-bottom: 4rem;
        }
        
        .section-title {
            font-size: 2.2rem;
            color: var(--primary-color);
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .section-title i {
            color: var(--accent-color);
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
        }
        
        .stat-card {
            background: white;
            padding: 2.5rem 2rem;
            border-radius: var(--border-radius);
            text-align: center;
            box-shadow: var(--box-shadow);
            transition: var(--transition);
            border-top: 5px solid var(--primary-color);
            position: relative;
            overflow: hidden;
        }
        
        .stat-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--box-shadow-hover);
        }
        
        .stat-card:nth-child(2) {
            border-color: var(--secondary-color);
        }
        
        .stat-card:nth-child(3) {
            border-color: var(--accent-color);
        }
        
        .stat-card:nth-child(4) {
            border-color: var(--success-color);
        }
        
        .stat-icon {
            font-size: 2.5rem;
            margin-bottom: 1.5rem;
            display: block;
        }
        
        .counter {
            font-size: 3.5rem;
            font-weight: 800;
            color: var(--primary-color);
            margin: 1rem 0;
            display: block;
            min-height: 60px;
        }
        
        .stat-label {
            color: #666;
            font-size: 1.1rem;
            font-weight: 600;
        }
        
        /* ===== الإنجازات الجميلة ===== */
        .achievements-section {
            margin-bottom: 4rem;
        }
        
        .achievements-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 1.5rem;
        }
        
        .achievement-card {
            background: white;
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--box-shadow);
            transition: var(--transition);
            position: relative;
        }
        
        .achievement-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--box-shadow-hover);
        }
        
        .achievement-header {
            padding: 1.5rem;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .achievement-icon {
            font-size: 2rem;
        }
        
        .achievement-year {
            background: var(--accent-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: bold;
            font-size: 0.9rem;
        }
        
        .achievement-body {
            padding: 1.5rem;
        }
        
        .achievement-text {
            font-size: 1.1rem;
            line-height: 1.7;
            margin-bottom: 1rem;
            color: var(--dark-color);
        }
        
        .achievement-category {
            display: inline-block;
            background: var(--light-color);
            color: var(--primary-color);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
        }
        
        /* ===== الخط الزمني الجميل ===== */
        .timeline-section {
            margin-bottom: 4rem;
        }
        
        .timeline {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .timeline::before {
            content: '';
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 4px;
            height: 100%;
            background: linear-gradient(to bottom, var(--secondary-color), var(--primary-color));
        }
        
        .timeline-item {
            margin: 2.5rem 0;
            position: relative;
            width: 50%;
            padding-left: 3rem;
        }
        
        .timeline-item:nth-child(odd) {
            margin-right: 50%;
            padding-left: 0;
            padding-right: 3rem;
        }
        
        .timeline-year {
            position: absolute;
            top: 0;
            background: var(--accent-color);
            color: white;
            padding: 0.5rem 1.5rem;
            border-radius: 20px;
            font-weight: bold;
            box-shadow: 0 4px 15px rgba(255, 87, 34, 0.3);
        }
        
        .timeline-item:nth-child(odd) .timeline-year {
            right: -80px;
        }
        
        .timeline-item:nth-child(even) .timeline-year {
            left: -80px;
        }
        
        .timeline-content {
            background: white;
            padding: 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
            position: relative;
        }
        
        .timeline-content::before {
            content: '';
            position: absolute;
            top: 20px;
            width: 20px;
            height: 20px;
            background: var(--accent-color);
            border-radius: 50%;
            border: 4px solid white;
            box-shadow: 0 0 0 3px var(--accent-color);
        }
        
        .timeline-item:nth-child(odd) .timeline-content::before {
            right: -40px;
        }
        
        .timeline-item:nth-child(even) .timeline-content::before {
            left: -40px;
        }
        
        /* ===== أزرار التحكم ===== */
        .control-buttons {
            position: fixed;
            top: 20px;
            right: 20px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            z-index: 1000;
        }
        
        .control-btn {
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 30px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
            font-family: 'Cairo', sans-serif;
            font-weight: 600;
            transition: var(--transition);
            box-shadow: 0 4px 15px rgba(26, 35, 126, 0.3);
        }
        
        .control-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(26, 35, 126, 0.4);
        }
        
        .control-btn.share {
            background: var(--success-color);
        }
        
        .control-btn.print {
            background: var(--info-color);
        }
        
        /* ===== رسوم متحركة ===== */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .stat-card, .achievement-card, .timeline-item {
            animation: fadeInUp 0.6s ease forwards;
            opacity: 0;
        }
        
        /* ===== متجاوب ===== */
        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2.5rem;
            }
            
            .hero-description {
                font-size: 1.1rem;
            }
            
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .achievements-grid {
                grid-template-columns: 1fr;
            }
            
            .timeline::before {
                left: 30px;
            }
            
            .timeline-item {
                width: 100%;
                padding-left: 60px;
                padding-right: 20px;
            }
            
            .timeline-item:nth-child(odd) {
                margin-right: 0;
                padding-right: 20px;
            }
            
            .timeline-item:nth-child(odd) .timeline-year,
            .timeline-item:nth-child(even) .timeline-year {
                left: -40px;
            }
            
            .timeline-item:nth-child(odd) .timeline-content::before,
            .timeline-item:nth-child(even) .timeline-content::before {
                left: -30px;
            }
            
            .control-buttons {
                top: 10px;
                right: 10px;
            }
            
            .control-btn {
                padding: 10px 15px;
                font-size: 0.9rem;
            }
        }
        
        @media (max-width: 480px) {
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .counter {
                font-size: 2.8rem;
            }
            
            .hero {
                padding: 3rem 1rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// === 2. عرض الإحصائيات ===
function renderStats() {
    const stats = gov.stats || {};
    const container = document.querySelector('.stats-grid');
    
    if (!container) {
        console.error('❌ لم يتم العثور على .stats-grid');
        return;
    }
    
    const statsData = [
        { 
            value: stats.projects || 0, 
            label: 'مشروع تنموي', 
            icon: '📊',
            delay: 0.1 
        },
        { 
            value: stats.roads || 0, 
            label: 'كيلومتر طرق', 
            icon: '🛣️',
            delay: 0.2 
        },
        { 
            value: stats.hospitals || 0, 
            label: 'مستشفى ومركز صحي', 
            icon: '🏥',
            delay: 0.3 
        },
        { 
            value: stats.jobs || 0, 
            label: 'فرصة عمل', 
            icon: '👥',
            delay: 0.4 
        }
    ];
    
    container.innerHTML = statsData.map((stat, index) => `
        <div class="stat-card" style="animation-delay: ${stat.delay}s">
            <div class="stat-icon">${stat.icon}</div>
            <div class="counter" data-target="${stat.value}">0</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
    
    // تشغيل العدادات
    setTimeout(animateCounters, 500);
}

// === 3. العدادات المتحركة ===
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target')) || 0;
        
        if (target <= 0) {
            counter.textContent = "0";
            return;
        }
        
        let count = 0;
        const duration = 2000; // 2 ثانية
        const increment = target / 500;
        
        const animate = () => {
            count += increment;
            if (count < target) {
                counter.textContent = Math.floor(count).toLocaleString();
                requestAnimationFrame(animate);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        setTimeout(() => requestAnimationFrame(animate), 300);
    });
}

// === 4. عرض الإنجازات ===
function renderAchievements() {
    const container = document.querySelector('.achievements-grid');
    if (!container || !gov.achievements || gov.achievements.length === 0) return;
    
    // ترتيب الإنجازات من الأحدث للأقدم
    const sortedAchievements = [...gov.achievements].sort((a, b) => b.year - a.year);
    
    container.innerHTML = sortedAchievements.map((achievement, index) => `
        <div class="achievement-card" style="animation-delay: ${index * 0.1}s">
            <div class="achievement-header">
                <div class="achievement-icon">${achievement.icon || '🏆'}</div>
                <div class="achievement-year">${achievement.year}</div>
            </div>
            <div class="achievement-body">
                <p class="achievement-text">${achievement.text}</p>
                <span class="achievement-category">${achievement.category || 'تنموي'}</span>
            </div>
        </div>
    `).join('');
}

// === 5. عرض الخط الزمني ===
function renderTimeline() {
    const container = document.querySelector('.timeline');
    if (!container || !gov.timeline || gov.timeline.length === 0) return;
    
    // ترتيب الخط الزمني من الأحدث للأقدم
    const sortedTimeline = [...gov.timeline].sort((a, b) => b.year - a.year);
    
    container.innerHTML = sortedTimeline.map((item, index) => `
        <div class="timeline-item" style="animation-delay: ${index * 0.15}s">
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-content">
                <p>${item.text}</p>
            </div>
        </div>
    `).join('');
}

// === 6. أزرار التحكم ===
function addControlButtons() {
    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'control-buttons';
    
    // زر العودة
    const backBtn = document.createElement('button');
    backBtn.className = 'control-btn';
    backBtn.innerHTML = '<i class="fas fa-arrow-right"></i> العودة';
    backBtn.onclick = () => window.location.href = 'map.html';
    
    // زر المشاركة
    const shareBtn = document.createElement('button');
    shareBtn.className = 'control-btn share';
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> مشاركة';
    shareBtn.onclick = shareAchievements;
    
    // زر الطباعة
    const printBtn = document.createElement('button');
    printBtn.className = 'control-btn print';
    printBtn.innerHTML = '<i class="fas fa-print"></i> طباعة';
    printBtn.onclick = () => window.print();
    
    buttonsContainer.appendChild(backBtn);
    buttonsContainer.appendChild(shareBtn);
    buttonsContainer.appendChild(printBtn);
    
    document.body.appendChild(buttonsContainer);
}

// === 7. مشاركة الإنجازات ===
function shareAchievements() {
    const shareData = {
        title: `إنجازات محافظة ${gov.name}`,
        text: `تعرف على إنجازات محافظة ${gov.name}:\n\n${gov.achievements.slice(0, 3).map(a => `✅ ${a.text} (${a.year})`).join('\n')}\n\n`,
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData)
            .catch(err => console.log('تم إلغاء المشاركة'));
    } else {
        navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
            .then(() => alert('✅ تم نسخ الإنجازات إلى الحافظة!'))
            .catch(() => prompt('انسخ الرابط:', window.location.href));
    }
}

// === 8. صفحة الخطأ ===
function showErrorPage() {
    return `
        <div style="
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 20px;
            text-align: center;
            font-family: 'Cairo', sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%);
        ">
            <div style="font-size: 8rem; margin-bottom: 20px; color: #ff5722;">🔍</div>
            <h1 style="color: #1a237e; margin-bottom: 20px; font-size: 2.5rem;">المحافظة غير موجودة</h1>
            <p style="color: #666; margin-bottom: 30px; font-size: 1.2rem; max-width: 500px;">
                عذراً، لم نتمكن من العثور على المحافظة المطلوبة. الرجاء التأكد من الرابط والمحاولة مرة أخرى.
            </p>
            <a href="index.html" style="
                display: inline-flex;
                align-items: center;
                gap: 10px;
                padding: 15px 30px;
                background: linear-gradient(135deg, #1a237e, #3949ab);
                color: white;
                text-decoration: none;
                border-radius: 30px;
                font-weight: bold;
                font-size: 1.1rem;
                transition: all 0.3s ease;
                box-shadow: 0 5px 20px rgba(26, 35, 126, 0.3);
            " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 25px rgba(26,35,126,0.4)'"
               onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 5px 20px rgba(26,35,126,0.3)'">
                <i class="fas fa-arrow-right"></i> العودة للخريطة الرئيسية
            </a>
        </div>
    `;
}

// === 9. تهيئة الصفحة ===
function initializePage() {
    console.log('🚀 بدء تحميل صفحة المحافظة:', gov.name);
    
    // 1. إضافة التنسيقات الجميلة
    addBeautifulStyles();
    
    // 2. تحديث الهيدر
    document.title = `${gov.name} - إنجازات مصر القومية`;
    document.getElementById('govName').textContent = gov.name;
    document.getElementById('govDesc').textContent = gov.desc;
    
    // 3. بناء الهيكل HTML
    document.body.innerHTML = `
        <div class="container">
            <!-- الهيدر -->
            <header class="hero">
                <div class="hero-content">
                    <h1 id="govName">${gov.name}</h1>
                    <p class="hero-description" id="govDesc">${gov.desc}</p>
                </div>
            </header>
            
            <!-- الإحصائيات -->
            <section class="stats-section">
                <h2 class="section-title"><i class="fas fa-chart-line"></i> الإحصائيات</h2>
                <div class="stats-grid">
                    <!-- سيتم ملؤها بالجافاسكريبت -->
                </div>
            </section>
            
            <!-- الإنجازات -->
            <section class="achievements-section">
                <h2 class="section-title"><i class="fas fa-trophy"></i> أبرز الإنجازات</h2>
                <div class="achievements-grid">
                    <!-- سيتم ملؤها بالجافاسكريبت -->
                </div>
            </section>
            
            <!-- الخط الزمني -->
            <section class="timeline-section">
                <h2 class="section-title"><i class="fas fa-history"></i> الخط الزمني</h2>
                <div class="timeline">
                    <!-- سيتم ملؤها بالجافاسكريبت -->
                </div>
            </section>
        </div>
    `;
    
    // 4. تحميل المحتوى
    renderStats();
    renderAchievements();
    renderTimeline();
    
    // 5. إضافة أزرار التحكم
    addControlButtons();
    
    // 6. إضافة الخطوط إذا لم تكن موجودة
    if (!document.querySelector('link[href*="fonts.googleapis.com"]')) {
        const fontLink = document.createElement('link');
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800&display=swap';
        fontLink.rel = 'stylesheet';
        document.head.appendChild(fontLink);
    }
    
    // 7. إضافة Font Awesome
    if (!document.querySelector('link[href*="font-awesome"]')) {
        const faLink = document.createElement('link');
        faLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
        faLink.rel = 'stylesheet';
        document.head.appendChild(faLink);
    }
    
    console.log('✅ صفحة المحافظة جاهزة!');
}

// === 10. بدء التشغيل ===
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    setTimeout(initializePage, 100);
}