const sidebar = document.getElementById('sidebar');
const sidebarTitle = document.getElementById('sidebarTitle');
const burgerBtn = document.getElementById('burgerBtn');
const headerTitle = document.querySelector('.header-title');
const content = document.querySelector('.content');

// ================= SIDEBAR TOGGLE =================
burgerBtn.addEventListener('click', () => {
    if (!sidebar.classList.contains('minimized')) {
        sidebar.classList.add('minimized');
        sidebarTitle.textContent = '…';
        headerTitle.style.marginLeft = '80px'; // slide left
        content.style.marginLeft = '80px';
    }
});

sidebarTitle.addEventListener('click', () => {
    if (sidebar.classList.contains('minimized')) {
        sidebar.classList.remove('minimized');
        sidebarTitle.textContent = '🔥 Kumpare';
        headerTitle.style.marginLeft = '250px'; // slide back
        content.style.marginLeft = '250px';
    }
});

// ================= DATE & TIME =================
function updateDateTime() {
    const now = new Date();
    const options = { weekday:'short', year:'numeric', month:'short', day:'numeric' };
    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString(undefined, options);
    document.getElementById('dateTime').textContent = `${date} • ${time}`;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ================= PAGE TRANSITION =================
document.querySelectorAll('.sidebar a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const url = link.href;
        const pageContent = document.getElementById('pageContent');

        pageContent.classList.remove('fade-enter', 'fade-enter-active');
        pageContent.classList.add('fade-exit', 'fade-exit-active');

        setTimeout(() => {
            window.location.href = url;
        }, 300);
    });
});

// Smooth enhancements for about page
    document.addEventListener('DOMContentLoaded', function() {
        // Add floating animation to hero image
        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            heroImg.style.animation = 'float 4s ease-in-out infinite';
        }
        
        // Add hover effect to skill tags
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach(tag => {
            tag.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            tag.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
        
        // Animate timeline items on scroll
        const timelineItems = document.querySelectorAll('.timeline-item');
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, observerOptions);
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            item.style.transition = 'all 0.5s ease';
            observer.observe(item);
        });
    });