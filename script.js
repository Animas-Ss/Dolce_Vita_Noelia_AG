/**
 * Dolce Vita - Landing Page Interactive Logic
 * Frontend Developer & UX/UI conversion logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. STICKY HEADER & SCROLL BEHAVIOR
    // ==========================================================================
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once at load time in case page was refreshed scrolled

    // ==========================================================================
    // 2. MOBILE MENU DRAWER (ACCESSIBLE TOGGLE)
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-btn');

    const toggleMenu = () => {
        const isOpen = mobileToggle.classList.toggle('open');
        mobileDrawer.classList.toggle('open');
        
        // Update accessibility attributes
        mobileToggle.setAttribute('aria-expanded', isOpen);
        mobileDrawer.setAttribute('aria-hidden', !isOpen);
        
        // Prevent body scrolling when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    };

    const closeMenu = () => {
        mobileToggle.classList.remove('open');
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking on any mobile navigation link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close drawer when clicking outside it (backdrop effect)
    document.addEventListener('click', (e) => {
        if (mobileDrawer.classList.contains('open') && 
            !mobileDrawer.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // ==========================================================================
    // 3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once revealed to maintain clean DOM rendering
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is fully in view
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }

    // ==========================================================================
    // 4. ACTIVE NAVIGATION LINK ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateActiveNavLink = () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - parseInt(getComputedStyle(document.documentElement).scrollPaddingTop || 0) - 10;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActiveNavLink);

    // ==========================================================================
    // 5. CONTACT FORM VALIDATION & SIMULATION (CRO FEEDBACK)
    // ==========================================================================
    const form = document.getElementById('contact-form');
    const successBanner = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    const spinner = submitBtn.querySelector('.spinner');
    
    // Form Inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');

    // Error Message Elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const phoneError = document.getElementById('phone-error');
    const messageError = document.getElementById('message-error');

    // Email Validation Regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Helper functions for showing / clearing errors
    const showError = (inputElement, errorElement, message) => {
        inputElement.classList.add('invalid');
        inputElement.setAttribute('aria-invalid', 'true');
        errorElement.textContent = message;
    };

    const clearError = (inputElement, errorElement) => {
        inputElement.classList.remove('invalid');
        inputElement.removeAttribute('aria-invalid');
        errorElement.textContent = '';
    };

    // Live validation on blur
    nameInput.addEventListener('blur', () => {
        if (!nameInput.value.trim()) {
            showError(nameInput, nameError, 'El nombre es obligatorio.');
        } else {
            clearError(nameInput, nameError);
        }
    });

    emailInput.addEventListener('blur', () => {
        const value = emailInput.value.trim();
        if (!value) {
            showError(emailInput, emailError, 'El correo electrónico es obligatorio.');
        } else if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Ingresa un correo electrónico válido.');
        } else {
            clearError(emailInput, emailError);
        }
    });

    phoneInput.addEventListener('blur', () => {
        if (!phoneInput.value.trim()) {
            showError(phoneInput, phoneError, 'El teléfono es obligatorio para coordinar.');
        } else {
            clearError(phoneInput, phoneError);
        }
    });

    messageInput.addEventListener('blur', () => {
        if (!messageInput.value.trim()) {
            showError(messageInput, messageError, 'Por favor, detállanos qué necesitas para cotizar.');
        } else {
            clearError(messageInput, messageError);
        }
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;

        // Reset previous errors
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(phoneInput, phoneError);
        clearError(messageInput, messageError);

        // Name Validation
        if (!nameInput.value.trim()) {
            showError(nameInput, nameError, 'El nombre es obligatorio.');
            isFormValid = false;
        }

        // Email Validation
        const emailVal = emailInput.value.trim();
        if (!emailVal) {
            showError(emailInput, emailError, 'El correo electrónico es obligatorio.');
            isFormValid = false;
        } else if (!emailRegex.test(emailVal)) {
            showError(emailInput, emailError, 'Ingresa un correo electrónico válido.');
            isFormValid = false;
        }

        // Phone Validation
        if (!phoneInput.value.trim()) {
            showError(phoneInput, phoneError, 'El teléfono es obligatorio para coordinar.');
            isFormValid = false;
        }

        // Message Validation
        if (!messageInput.value.trim()) {
            showError(messageInput, messageError, 'Por favor, detállanos qué necesitas para cotizar.');
            isFormValid = false;
        }

        if (!isFormValid) {
            // Scroll to the first invalid field for better UX
            const firstInvalid = form.querySelector('.invalid');
            if (firstInvalid) {
                firstInvalid.focus();
            }
            return;
        }

        // Send Simulation (UX/CRO loading state)
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        spinner.classList.remove('hidden');

        // Simulate API network call (1.5 seconds)
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
            spinner.classList.add('hidden');
            
            // Show Success Banner and reset form
            successBanner.classList.remove('hidden');
            form.reset();

            // Auto-scroll slightly to show the success banner clearly
            successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Hide success banner after 8 seconds
            setTimeout(() => {
                successBanner.classList.add('hidden');
            }, 8000);

        }, 1500);
    });
});
