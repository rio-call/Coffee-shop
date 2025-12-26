// ===== تهيئة الصفحة =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('فنجان | Coffee & Talk ☕');

    // حبات القهوة المتحركة (للمنيو)
    initCoffeeBeans();

    // أكواب القهوة المتحركة (لصفحة login & profile)
    initFloatingCups();
});

// ===== حبات القهوة المتحركة (عناصر موجودة في HTML) =====
function initCoffeeBeans() {
    const beans = document.querySelectorAll('.coffee-bean');

    beans.forEach(bean => {
        const randomLeft = Math.random() * 100;
        const randomTop = Math.random() * 100;
        const randomDelay = Math.random() * 10;
        const randomDuration = 15 + Math.random() * 10;

        bean.style.left = `${randomLeft}%`;
        bean.style.top = `${randomTop}%`;
        bean.style.animationDelay = `${randomDelay}s`;
        bean.style.animationDuration = `${randomDuration}s`;

        const colors = ['#8B4513', '#D4A76A', '#5D4037', '#A0522D'];
        bean.style.color = colors[Math.floor(Math.random() * colors.length)];
    });
}

// ===== أكواب قهوة متحركة (بدون HTML) =====
function initFloatingCups() {
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
        overflow: hidden;
    `;
    document.body.appendChild(container);

    for (let i = 0; i < 10; i++) {
        const cup = document.createElement('div');
        cup.textContent = '☕';
        cup.style.cssText = `
            position: absolute;
            font-size: ${20 + Math.random() * 20}px;
            color: rgba(139, 69, 19, ${0.1 + Math.random() * 0.3});
            left: ${Math.random() * 100}%;
            top: 100%;
            animation: floatCup ${10 + Math.random() * 10}s linear ${Math.random() * 5}s infinite;
        `;
        container.appendChild(cup);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatCup {
            0% { transform: translateY(0) rotate(0); opacity: 0; }
            10% { opacity: 0.5; }
            90% { opacity: 0.5; }
            100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}