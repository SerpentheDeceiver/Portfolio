/**
 * Scroll Animations
 * Intersection Observer for scroll-triggered animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // INTERSECTION OBSERVER SETUP
    // ============================================

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    // Observer for fade-in animations
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('scroll-hidden');
            }
        });
    }, observerOptions);

    // Observer for skill cards (with level animation)
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('scroll-hidden');
            }
        });
    }, observerOptions);

    // ============================================
    // OBSERVE ELEMENTS
    // ============================================

    // Observe all scroll-hidden elements
    const scrollElements = document.querySelectorAll('.scroll-hidden');
    scrollElements.forEach(el => {
        if (el.classList.contains('skill-card')) {
            skillObserver.observe(el);
        } else {
            fadeObserver.observe(el);
        }
    });

    // ============================================
    // STAGGER ANIMATION FOR GRIDS
    // ============================================

    function staggerAnimation(container, itemSelector, delay = 100) {
        const items = container.querySelectorAll(itemSelector);
        items.forEach((item, index) => {
            item.style.animationDelay = `${index * delay}ms`;
        });
    }

    // Apply stagger to skills grid
    const skillsGrids = document.querySelectorAll('.skills-grid');
    skillsGrids.forEach(grid => {
        staggerAnimation(grid, '.skill-card', 100);
    });

    // Apply stagger to projects grid
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        staggerAnimation(projectsGrid, '.project-card', 150);
    }

    // ============================================
    // PARALLAX EFFECT (OPTIONAL)
    // ============================================

    const parallaxElements = document.querySelectorAll('.parallax-slow, .parallax-medium, .parallax-fast');

    if (parallaxElements.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;

            parallaxElements.forEach(el => {
                let speed = 0.5;

                if (el.classList.contains('parallax-medium')) {
                    speed = 0.3;
                } else if (el.classList.contains('parallax-fast')) {
                    speed = 0.7;
                }

                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // ============================================
    // COUNTER ANIMATION FOR STATS (IF NEEDED)
    // ============================================

    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // Observe counter elements
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => counterObserver.observe(counter));

    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================

    // Reduce motion for users who prefer it
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (prefersReducedMotion.matches) {
        // Disable animations for users who prefer reduced motion
        document.querySelectorAll('.animate-float, .animate-float-slow, .animate-float-subtle').forEach(el => {
            el.style.animation = 'none';
        });
    }
});
