/**
 * Portfolio Website - Main Scripts
 * Copyright 2026 Ganesh Arumugam
 * 
 * Handles navbar behavior, scroll spying, and mobile menu interactions.
 */

window.addEventListener('DOMContentLoaded', event => {

    /**
     * Shrinks the navbar when the page is scrolled down.
     * Toggles the 'navbar-shrink' class based on scroll position.
     */
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink');
        } else {
            navbarCollapsible.classList.add('navbar-shrink');
        }
    };

    // Initialize navbar state
    navbarShrink();

    // Add scroll event listener to shrink navbar on scroll
    document.addEventListener('scroll', navbarShrink);

    /**
     * Activate Bootstrap scrollspy on the main navigation element
     */
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    }

    /**
     * Collapse responsive navbar when toggler is visible and a link is clicked.
     * This ensures the menu closes automatically on mobile devices after selection.
     */
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );

    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

});
