import PackageCard from '../components/package-card.js';

import { allPackages } from '../data/packages.js';

const PackagesPage = {
    render: async () => `
        <div class="page-header" style="background: url('https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop') center/cover no-repeat; height: 40vh; position: relative; display: flex; align-items: center; justify-content: center; text-align: center;">
            <div style="position: absolute; top:0; left:0; right:0; bottom:0; background: rgba(11,28,45,0.6);"></div>
            <div class="container fade-in text-white" style="position: relative; z-index: 2;">
                <h1 style="font-size: 3.5rem; margin-bottom: 10px;">Holiday Packages</h1>
                <p style="font-size: 1.2rem; font-weight: 300; letter-spacing: 1px;">Curated itineraries for an unforgettable Indian journey.</p>
            </div>
        </div>

        <section class="section section-bg-light">
            <div class="container">
                <!-- Filters -->
                <div class="filters fade-in" style="display: flex; justify-content: center; gap: 15px; margin-bottom: 40px; flex-wrap: wrap;">
                    <button class="filter-btn active" data-filter="all" style="padding: 10px 24px; border: 1px solid var(--color-primary); border-radius: 30px; font-weight: 500; transition: all var(--transition-fast);">All Destinations</button>
                    <button class="filter-btn" data-filter="kerala" style="padding: 10px 24px; border: 1px solid var(--color-border); border-radius: 30px; font-weight: 500; background: var(--color-white); transition: all var(--transition-fast);">Kerala</button>
                    <button class="filter-btn" data-filter="north" style="padding: 10px 24px; border: 1px solid var(--color-border); border-radius: 30px; font-weight: 500; background: var(--color-white); transition: all var(--transition-fast);">North India (Golden Triangle)</button>
                    <button class="filter-btn" data-filter="combo" style="padding: 10px 24px; border: 1px solid var(--color-border); border-radius: 30px; font-weight: 500; background: var(--color-white); transition: all var(--transition-fast);">Multi-Region</button>
                </div>

                <!-- Grid -->
                <div id="packages-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 40px;">
                    ${allPackages.map(pkg => `<div class="pkg-wrapper" data-category="${pkg.category}">${PackageCard.render(pkg)}</div>`).join('')}
                </div>
                
                <div class="text-center" style="margin-top: 60px;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 15px;">Looking for something unique?</h3>
                    <p style="color: var(--color-text-muted); margin-bottom: 25px;">Let our UK-based travel experts design a bespoke itinerary from scratch.</p>
                    <a href="/contact" class="btn btn-primary">Request Custom Itinerary</a>
                </div>
            </div>
        </section>

        <style>
            .filter-btn.active {
                background: var(--color-primary) !important;
                color: var(--color-white) !important;
                border-color: var(--color-primary) !important;
            }
            .filter-btn:hover {
                border-color: var(--color-primary);
            }
        </style>
    `,
    afterRender: () => {
        const btns = document.querySelectorAll('.filter-btn');
        const items = document.querySelectorAll('.pkg-wrapper');

        btns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class
                btns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'var(--color-white)';
                    b.style.color = 'var(--color-text-main)';
                    b.style.borderColor = 'var(--color-border)';
                });

                // Add active to clicked
                btn.classList.add('active');
                btn.style.background = 'var(--color-primary)';
                btn.style.color = 'var(--color-white)';
                btn.style.borderColor = 'var(--color-primary)';

                const filter = btn.getAttribute('data-filter');

                items.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                });
            });
        });

        // Check URL params for pre-filter
        const urlParams = new URLSearchParams(window.location.search);
        const destParam = urlParams.get('dest');
        if (destParam) {
            let filterMap = {
                'kerala': 'kerala',
                'golden-triangle': 'north'
            };
            let mappedFilter = filterMap[destParam];
            if (mappedFilter) {
                const targetBtn = document.querySelector(`.filter-btn[data-filter="${mappedFilter}"]`);
                if (targetBtn) targetBtn.click();
            }
        }
    }
};

export default PackagesPage;
