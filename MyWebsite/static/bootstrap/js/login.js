// Add floating animation to brand icon
    document.addEventListener('DOMContentLoaded', function() {
        const brandIcon = document.querySelector('.brand-icon');
        if (brandIcon) {
            brandIcon.style.animation = 'float 4s ease-in-out infinite';
        }
        
        // Auto-dismiss alerts after 5 seconds
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => {
            setTimeout(() => {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }, 5000);
        });
    });