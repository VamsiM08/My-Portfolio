/* ==========================================================================
   Mittapalem Vamsi Krishna - Interactive Portfolio Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Dynamic Typing Effect for Hero Subtitle ---
    const typingElement = document.getElementById('typing-text');
    const roles = [
        'Full Stack Developer',
        'Python Developer',
        'CS Undergraduate @ MITS',
        'Database & SQL Enthusiast',
        'Problem Solver'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingDelay = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingDelay = 400; // Pause before typing next word
        }

        setTimeout(typeEffect, typingDelay);
    }

    if (typingElement) {
        typeEffect();
    }

    // --- 2. Dark / Light Theme Switcher ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('vamsi_theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('vamsi_theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // --- 3. Sticky Navbar & Active Section Indicator ---
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Active Nav Link
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // --- 4. Mobile Navigation Menu Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // --- 5. Resume Modal & Download Controls ---
    const resumeModal = document.getElementById('resume-modal');
    const heroPreviewBtn = document.getElementById('hero-preview-btn');
    const closeResumeBtn = document.getElementById('close-resume-btn');
    const modalCloseAction = document.getElementById('modal-close-action');
    const modalDlPdfBtn = document.getElementById('modal-dl-pdf-btn');

    function openResumeModal() {
        resumeModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeResumeModal() {
        resumeModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (heroPreviewBtn) heroPreviewBtn.addEventListener('click', openResumeModal);
    if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResumeModal);
    if (modalCloseAction) modalCloseAction.addEventListener('click', closeResumeModal);

    if (modalDlPdfBtn) {
        modalDlPdfBtn.addEventListener('click', () => {
            const iframe = document.getElementById('resume-frame');
            if (iframe && iframe.contentWindow && iframe.contentWindow.downloadPDF) {
                iframe.contentWindow.downloadPDF();
            } else {
                window.open('resume.html?download=pdf', '_blank');
            }
        });
    }

    // Close modal on click outside content
    resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            closeResumeModal();
        }
    });

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
            closeResumeModal();
        }
    });

    // --- 6. Contact Form Interaction ---
    const contactForm = document.getElementById('contact-form');
    const formResponse = document.getElementById('form-response');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value;
            
            formResponse.textContent = `Thank you, ${name}! Your message has been sent successfully. I will get back to you soon.`;
            formResponse.className = 'form-response success';
            contactForm.reset();

            setTimeout(() => {
                formResponse.style.display = 'none';
            }, 6000);
        });
    }
});
