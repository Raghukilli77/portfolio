(() => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    const backToTopBtn = document.getElementById('back-to-top');
    const copyEmailBtn = document.getElementById('copy-email-btn');

    // Mobile navigation toggle
    if (menuToggle && navLinks) {
        const closeMenu = () => {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !isOpen);
                icon.classList.toggle('fa-xmark', isOpen);
            }
        });

        navAnchors.forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMenu();
            }
        });
    }

    // Active section highlight in navbar (scroll-spy)
    const sections = document.querySelectorAll('main section[id]');
    if (sections.length > 0 && navAnchors.length > 0 && 'IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute('id');
                    navAnchors.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                });
            },
            { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
        );
        sections.forEach((section) => navObserver.observe(section));
    }

    // Subtle scroll-reveal for cards (respects prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll(
        '.about-card, .skill-category, .project-card, .resume-box, .contact-box'
    );
    if (!prefersReducedMotion && revealTargets.length > 0 && 'IntersectionObserver' in window) {
        revealTargets.forEach((el) => el.classList.add('reveal-ready'));
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('reveal-visible');
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.1 }
        );
        revealTargets.forEach((el) => revealObserver.observe(el));
    }

    // One-click copy email button
    if (copyEmailBtn) {
        const email = 'raghukilli99@gmail.com';
        const label = copyEmailBtn.querySelector('span');
        let resetTimer = null;

        copyEmailBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(email);
                copyEmailBtn.classList.add('copied');
                if (label) label.textContent = 'Copied!';
                clearTimeout(resetTimer);
                resetTimer = setTimeout(() => {
                    copyEmailBtn.classList.remove('copied');
                    if (label) label.textContent = 'Copy Email';
                }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // Back-to-top button visibility and click
    if (backToTopBtn) {
        const toggleBackToTop = () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 400);
        };
        window.addEventListener('scroll', toggleBackToTop, { passive: true });
        toggleBackToTop();

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }
})();
