document.addEventListener('DOMContentLoaded', () => {
    // Navigation Highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Form Validation Functions
    const validateForm = (formId, rules) => {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            const formData = {};

            // Clear previous errors
            form.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
            form.querySelectorAll('.form-control').forEach(el => el.style.borderColor = 'var(--border-color)');

            // Validate fields
            for (const [fieldName, rule] of Object.entries(rules)) {
                const input = form.querySelector(`[name="${fieldName}"]`);
                if (!input) continue;
                
                const value = input.value.trim();
                formData[fieldName] = value;

                if (rule.required && !value) {
                    showError(input, 'This field is required');
                    isValid = false;
                } else if (rule.email && !isValidEmail(value)) {
                    showError(input, 'Please enter a valid email');
                    isValid = false;
                }
            }

            if (isValid) {
                // Mock submission
                const successMsg = form.querySelector('.success-message');
                if (successMsg) {
                    successMsg.style.display = 'block';
                    successMsg.textContent = 'Message sent successfully! (Mock Submission)';
                    form.reset();
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 5000);
                }
            }
        });
    };

    const showError = (input, message) => {
        const formGroup = input.closest('.form-group');
        const errorDisplay = formGroup.querySelector('.error-message') || createErrorElement(formGroup);
        errorDisplay.textContent = message;
        errorDisplay.style.display = 'block';
        input.style.borderColor = '#ff4444';
    };

    const createErrorElement = (parent) => {
        const el = document.createElement('div');
        el.className = 'error-message';
        parent.appendChild(el);
        return el;
    };

    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    // Initialize Forms
    validateForm('contact-form', {
        name: { required: true },
        email: { required: true, email: true },
        subject: { required: true },
        message: { required: true }
    });

    validateForm('support-form', {
        name: { required: true },
        email: { required: true, email: true },
        game: { required: true },
        issueType: { required: true },
        message: { required: true }
    });

    validateForm('beta-form', {
        name: { required: true },
        email: { required: true, email: true }
    });


    // Game Filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    const gameCards = document.querySelectorAll('.game-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active to clicked
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                gameCards.forEach(card => {
                    const genres = card.getAttribute('data-genre').split(' '); // Allow multiple genres
                    
                    if (filter === 'all' || genres.includes(filter)) {
                        card.style.display = 'block';
                        // Add animation here if desired
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // Accordion (FAQ)
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            
            // Toggle current
            item.classList.toggle('active');

            // Close others (optional - standard accordion behavior)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.parentElement.classList.remove('active');
                }
            });
        });
    });
});
