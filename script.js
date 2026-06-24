document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuToggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        if (navMenu.classList.contains('open')) {
            menuToggleIcon.className = 'ri-close-line';
        } else {
            menuToggleIcon.className = 'ri-menu-line';
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggleIcon.className = 'ri-menu-line';
        });
    });


    // --- Sticky Header on Scroll ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // --- Typing Animation ---
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = [
        'Computer Science Engineer',
        'Generative AI Specialist',
        'Frontend Web Developer',
        'Dedicated Problem Solver'
    ];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 100);
        }
    }

    // Start the typing animation
    if (textArray.length) setTimeout(type, 1000);


    // --- Reveal Elements on Scroll (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's a skill column, trigger progress bar animation
                if (entry.target.classList.contains('skills-column') || entry.target.contains(skillBars[0])) {
                    animateSkillBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const widthValue = bar.getAttribute('data-width');
            bar.style.width = widthValue;
        });
    }


    // --- ScrollSpy: Active Link Highlighter ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            }
        });
    });


    // --- Contact Form Submission Handler ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Clear previous states
        formStatus.className = 'form-status';
        formStatus.innerHTML = '';

        if (!name || !email || !subject || !message) {
            formStatus.classList.add('error');
            formStatus.innerHTML = '<i class="ri-error-warning-line"></i> Please fill in all fields.';
            return;
        }

        // Simulate message sending API call
        formStatus.classList.add('success');
        formStatus.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Ingesting message...';

        setTimeout(() => {
            formStatus.innerHTML = '<i class="ri-checkbox-circle-line"></i> Thank you! Message sent successfully.';
            contactForm.reset();
            
            // Clear status after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
                setTimeout(() => {
                    formStatus.className = 'form-status';
                    formStatus.innerHTML = '';
                    formStatus.style.display = '';
                }, 300);
            }, 5000);
        }, 1500);
    });
});
