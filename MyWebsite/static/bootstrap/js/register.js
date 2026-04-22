// Password validation and requirements
    document.addEventListener('DOMContentLoaded', function() {
        const passwordInput = document.getElementById('password');
        const confirmInput = document.getElementById('confirmPassword');
        const requirementsDiv = document.getElementById('passwordRequirements');
        const lengthReq = document.getElementById('lengthReq');
        
        // Show requirements on focus
        passwordInput.addEventListener('focus', function() {
            requirementsDiv.style.display = 'block';
        });
        
        // Hide requirements on blur if no value
        passwordInput.addEventListener('blur', function() {
            if (!passwordInput.value) {
                requirementsDiv.style.display = 'none';
            }
        });
        
        // Check password length
        passwordInput.addEventListener('input', function() {
            const isValidLength = passwordInput.value.length >= 6;
            if (isValidLength) {
                lengthReq.classList.add('valid');
                lengthReq.classList.remove('invalid');
                lengthReq.innerHTML = '<i class="bi bi-check-circle-fill"></i> At least 6 characters';
            } else {
                lengthReq.classList.add('invalid');
                lengthReq.classList.remove('valid');
                lengthReq.innerHTML = '<i class="bi bi-x-circle-fill"></i> At least 6 characters';
            }
        });
        
        // Confirm password validation
        confirmInput.addEventListener('input', function() {
            if (confirmInput.value && confirmInput.value !== passwordInput.value) {
                confirmInput.style.borderColor = '#dc3545';
                confirmInput.style.boxShadow = '0 0 0 3px rgba(220,53,69,0.1)';
            } else {
                confirmInput.style.borderColor = '#198754';
                confirmInput.style.boxShadow = '0 0 0 3px rgba(25,135,84,0.1)';
            }
        });
        
        // Form validation before submit
        const form = document.getElementById('registerForm');
        form.addEventListener('submit', function(e) {
            if (passwordInput.value !== confirmInput.value) {
                e.preventDefault();
                // Show error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'alert alert-custom alert-danger alert-dismissible fade show';
                errorDiv.innerHTML = `
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Passwords do not match!
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                `;
                form.insertBefore(errorDiv, form.firstChild);
                
                // Auto dismiss after 3 seconds
                setTimeout(() => {
                    errorDiv.remove();
                }, 3000);
            } else if (passwordInput.value.length < 6) {
                e.preventDefault();
                const errorDiv = document.createElement('div');
                errorDiv.className = 'alert alert-custom alert-danger alert-dismissible fade show';
                errorDiv.innerHTML = `
                    <i class="bi bi-exclamation-triangle me-2"></i>
                    Password must be at least 6 characters long!
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                `;
                form.insertBefore(errorDiv, form.firstChild);
                
                setTimeout(() => {
                    errorDiv.remove();
                }, 3000);
            }
        });
        
        // Auto-dismiss alerts after 5 seconds
        const alerts = document.querySelectorAll('.alert');
        alerts.forEach(alert => {
            setTimeout(() => {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }, 5000);
        });
    });