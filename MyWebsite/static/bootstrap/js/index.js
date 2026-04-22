    // Additional smooth enhancements
    document.addEventListener('DOMContentLoaded', function() {
        // Add floating animation to hero image on load
        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            heroImg.style.animation = 'float 4s ease-in-out infinite';
        }
        
        // Add hover effect to stat items
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.transition = 'all 0.3s ease';
            });
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    });
