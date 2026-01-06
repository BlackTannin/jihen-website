// 平滑滚动
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动到锚点
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Tabs 切换功能
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有 active 类
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // 添加 active 类到当前按钮
            this.classList.add('active');
            
            // 这里可以根据 tab 值切换不同的案例内容
            const tabValue = this.getAttribute('data-tab');
            console.log('切换到标签:', tabValue);
            // 可以在这里添加切换案例内容的逻辑
        });
    });

    // 导航栏滚动效果（可选）
    let lastScroll = 0;
    const header = document.querySelector('.website-header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 可以根据滚动位置添加导航栏样式变化
        if (currentScroll > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
});

