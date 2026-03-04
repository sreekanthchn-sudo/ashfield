/**
 * Simple SPA Router
 */

// Detect base path (useful for GitHub Pages project sites)
const getBasePath = () => {
    const path = window.location.pathname;
    // If we're on a GitHub Pages project site, the first segment is the repo name
    if (window.location.hostname.includes('github.io') && path !== '/') {
        const segments = path.split('/').filter(Boolean);
        if (segments.length > 0) {
            return `/${segments[0]}`;
        }
    }
    return '';
};

const BASE_PATH = getBasePath();
const routes = {};

export function registerRoute(path, component) {
    routes[path] = component;
}

export function getAssetPath(path) {
    if (path.startsWith('http')) return path;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `${BASE_PATH}${normalized}`;
}

export async function navigateTo(path) {
    // Basic normalized path
    let normalizedPath = path.split('?')[0] || '/';

    // Strip base path if it exists for matching
    if (BASE_PATH && normalizedPath.startsWith(BASE_PATH)) {
        normalizedPath = normalizedPath.slice(BASE_PATH.length) || '/';
    }

    // Find matching route or fallback to 404/home
    const routeInfo = routes[normalizedPath] || routes['/'];
    if (!routeInfo) {
        console.error('Route not found:', path);
        return;
    }

    const appContainer = document.getElementById('app');

    // Transition out
    appContainer.classList.add('page-transitioning');

    // Wait for fade out
    await new Promise(resolve => setTimeout(resolve, 300));

    // Update URL without page reload
    const fullPath = BASE_PATH + normalizedPath;
    window.history.pushState({}, '', fullPath);

    // Scroll to top
    window.scrollTo(0, 0);

    // Call the component render function
    appContainer.innerHTML = await routeInfo.render();

    // Initialize any page specific JS (sliders, observers)
    if (routeInfo.afterRender) {
        routeInfo.afterRender();
    }

    // Re-initialize intersection observers for new content
    initScrollAnimations();

    // Update active nav links
    updateNavLinks(normalizedPath);

    // Transition in
    appContainer.classList.remove('page-transitioning');
}

// Handle Back/Forward buttons
window.addEventListener('popstate', () => {
    navigateTo(window.location.pathname);
});

// Helper to attach link clicks
export function initRouterLinks() {
    document.body.addEventListener('click', e => {
        // Find closest anchor tag
        const link = e.target.closest('a');

        // If it's a valid internal link
        if (link && link.href.startsWith(window.location.origin) && !link.hasAttribute('target')) {
            e.preventDefault();
            navigateTo(link.pathname);
        }
    });
}

function updateNavLinks(currentPath) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.pathname === currentPath || (link.pathname === '/' && currentPath === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}
