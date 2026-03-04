import { registerRoute, initRouterLinks, navigateTo } from './router.js';

// Import Components
import Header from './components/header.js';
import Footer from './components/footer.js';
import FloatingActions from './components/floating.js';

// Import Pages
import HomePage from './pages/home.js';
import DestinationsPage from './pages/destinations.js';
import PackagesPage from './pages/packages.js';
import PackageDetail from './pages/package-detail.js';
import { packageDB } from './data/packages.js';
import WhyUsPage from './pages/why-us.js';
import AboutPage from './pages/about.js';
import ReviewsPage from './pages/reviews.js';
import FAQsPage from './pages/faqs.js';
import ContactPage from './pages/contact.js';
import PrivacyPage from './pages/privacy.js';

// Initialize layout
document.getElementById('header').innerHTML = Header.render();
document.getElementById('footer').innerHTML = Footer.render();
document.getElementById('floating-actions').innerHTML = FloatingActions.render();

if (Header.afterRender) Header.afterRender();
if (Footer.afterRender) Footer.afterRender();
if (FloatingActions.afterRender) FloatingActions.afterRender();

// Register Routes
registerRoute('/', HomePage);
registerRoute('/home', HomePage);
registerRoute('/destinations', DestinationsPage);
registerRoute('/packages', PackagesPage);

Object.keys(packageDB).forEach(key => {
    registerRoute(key, PackageDetail);
});

registerRoute('/why-us', WhyUsPage);
registerRoute('/about', AboutPage);
registerRoute('/reviews', ReviewsPage);
registerRoute('/faqs', FAQsPage);
registerRoute('/contact', ContactPage);
registerRoute('/privacy-policy', PrivacyPage);

// Initialize SPA routing functionality
initRouterLinks();

// Initial Load
navigateTo(window.location.pathname);
