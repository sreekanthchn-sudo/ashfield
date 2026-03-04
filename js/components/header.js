import { getAssetPath } from '../router.js';

const Header = {
    render: () => `
        <div class="container header-inner">
            <a href="/" class="logo" style="display: flex; align-items: center; text-decoration: none;">
                <img src="${getAssetPath('assets/logo.png')}" alt="Ashfield Travel Logo" style="height: 85px; width: auto; object-fit: contain;">
            </a>
            
            <nav class="nav-links" id="desktop-nav">
                <a href="/">Home</a>
                <a href="/destinations">Destinations</a>
                <a href="/packages">Packages</a>
                <a href="/why-us">Why Us</a>
                <a href="/about">About</a>
            </nav>
            
            <div class="nav-actions" style="display: flex; gap: 15px; align-items: center;">
                <a href="/contact" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.9rem;">Enquire Now</a>
                <button class="mobile-menu-btn" id="mobile-menu-toggle">
                    ☰
                </button>
            </div>
        </div>
        
        <!-- Mobile Dropdown -->
        <div class="mobile-nav" id="mobile-dropdown" style="display: none; position: absolute; top: var(--header-height); left: 0; width: 100%; background: var(--color-white); box-shadow: 0 4px 6px rgba(0,0,0,0.1); flex-direction: column; padding: 20px;">
            <a href="/" style="padding: 15px 0; border-bottom: 1px solid var(--color-border);">Home</a>
            <a href="/destinations" style="padding: 15px 0; border-bottom: 1px solid var(--color-border);">Destinations</a>
            <a href="/packages" style="padding: 15px 0; border-bottom: 1px solid var(--color-border);">Packages</a>
            <a href="/why-us" style="padding: 15px 0; border-bottom: 1px solid var(--color-border);">Why Us</a>
            <a href="/about" style="padding: 15px 0; border-bottom: 1px solid var(--color-border);">About</a>
            <a href="/contact" style="padding: 15px 0;">Contact</a>
        </div>
    `,
    afterRender: () => {
        // Sticky Header Effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                header.style.height = '90px';
                header.querySelector('.logo img').style.height = '65px';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
                header.style.height = 'var(--header-height)';
                header.querySelector('.logo img').style.height = '85px';
            }
        });

        // Mobile Menu Toggle
        const toggle = document.getElementById('mobile-menu-toggle');
        const dropdown = document.getElementById('mobile-dropdown');

        toggle.addEventListener('click', () => {
            if (dropdown.style.display === 'none') {
                dropdown.style.display = 'flex';
                toggle.textContent = '✕';
            } else {
                dropdown.style.display = 'none';
                toggle.textContent = '☰';
            }
        });

        // Close on link click
        dropdown.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                dropdown.style.display = 'none';
                toggle.textContent = '☰';
            });
        });
    }
};

export default Header;
