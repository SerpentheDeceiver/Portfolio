/**
 * animations.js
 * Handles scroll-based animations using Intersection Observer
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Config
    const observerOptions = {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    };

    // 2. Observer Callback
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const animationClass = target.getAttribute('data-animation');

                if (animationClass) {
                    target.classList.remove('scroll-hidden');
                    target.classList.add(animationClass);
                }

                observer.unobserve(target); // Animate only once
            }
        });
    }, observerOptions);

    // 3. Setup Functions
    const setupAnimation = (selector, animationClass, stagger = 0) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('scroll-hidden');
            el.setAttribute('data-animation', animationClass);
            if (stagger > 0) {
                // Using style for stagger to avoid hundreds of classes
                el.style.animationDelay = `${index * stagger}ms`;
            }
            observer.observe(el);
        });
    };

    // 4. Mappings (as per prompt)

    // About -> slide-in (Slide In Left)
    setupAnimation('#about .row', 'animate-slide-left');

    // Skills -> staggered pop (Targeting List Items)
    // Needs to target li inside #about ul or specifically the skills list
    // Assuming the ul in #about is the skills list or contains it.
    // Based on index.html, there is a ul inside #about.
    setupAnimation('#about ul li', 'animate-pop', 100);

    // Projects -> fade + scale (Portfolio Items)
    setupAnimation('.portfolio-item', 'animate-scale', 150);

    // Contact -> slide-up
    setupAnimation('#contact .row', 'animate-slide-up');

    // Extra: Animate Section Headings
    setupAnimation('.page-section-heading', 'animate-fade-up');

});
