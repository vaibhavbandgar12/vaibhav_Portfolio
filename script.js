/**
 * Vaibhav Bandgar Portfolio - Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Scroll Handling
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 2. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Once revealed, stay revealed
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 2b. Scrollspy — Active Nav Link on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links .nav-item');
    const mobileNavLinks = document.querySelectorAll('.mobile-links a[href^="#"]');

    const setActiveNav = (id) => {
        // Desktop
        navItems.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        // Mobile
        mobileNavLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
    };

    const navHeight = navbar.offsetHeight;

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveNav(entry.target.getAttribute('id'));
            }
        });
    }, {
        // Trigger when a section crosses 30% visibility, accounting for fixed navbar
        rootMargin: `-${navHeight}px 0px -60% 0px`,
        threshold: 0
    });

    sections.forEach(section => sectionObserver.observe(section));

    // 3. Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Mobile Menu Navigation Handling
    const mobileMenuOpenBtn = document.getElementById('mobile-menu-open');
    const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
    const mobileNavOverlay = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    if (mobileMenuOpenBtn && mobileNavOverlay) {
        mobileMenuOpenBtn.addEventListener('click', () => {
            mobileNavOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }

    const closeMobileMenu = () => {
        if (mobileNavOverlay) {
            mobileNavOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore background scrolling
        }
    };

    if (mobileMenuCloseBtn) {
        mobileMenuCloseBtn.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 5. Mouse Parallax for ambient blobs
    const bg = document.querySelector('.ambient-bg');
    if (bg) {
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            bg.style.transform = `translate(-${x * 20}px, -${y * 20}px)`;
        });
    }

});
