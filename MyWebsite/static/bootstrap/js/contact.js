// Smooth enhancements for contact page
    document.addEventListener('DOMContentLoaded', function() {
        // Animate contact cards on scroll
        const contactCards = document.querySelectorAll('.contact-card');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        contactCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `all 0.5s ease ${index * 0.1}s`;
            observer.observe(card);
        });
        
        // Form submission handling (optional - prevent default for demo)
        const contactForm = document.querySelector('form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                // Show success message (you can implement actual form submission here)
                alert('Thank you for your message! I\'ll get back to you soon.');
                contactForm.reset();
            });
        }
    });