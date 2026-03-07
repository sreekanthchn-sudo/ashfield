import EnquiryForm from '../components/enquiry-form.js';
import { packageDB } from '../data/packages.js';

// Strip GitHub Pages base path (e.g. /ashfield) to match packageDB keys
function getPackagePath() {
    let path = window.location.pathname;
    if (window.location.hostname.includes('github.io') && path !== '/') {
        const segments = path.split('/').filter(Boolean);
        if (segments.length > 0) {
            path = '/' + segments.slice(1).join('/');
        }
    }
    return path;
}

const PackageDetail = {
    render: async () => {
        const path = getPackagePath();
        const pkg = packageDB[path];

        // Fallback for an unknown route
        if (!pkg) {
            return `
                <div class="page-header" style="background: var(--color-primary); padding: 120px 0 60px 0; text-align: center;">
                    <div class="container fade-in text-white">
                        <h1 style="font-size: 3rem;">Package Not Found</h1>
                        <a href="/packages" class="btn btn-outline" style="margin-top: 20px;">View All Packages</a>
                    </div>
                </div>
            `;
        }

        return `
            <!-- Hero -->
            <div class="page-header" style="background: url('${pkg.image}') center/cover no-repeat; height: 60vh; position: relative; display: flex; align-items: center; justify-content: center; text-align: center;">
                <div style="position: absolute; top:0; left:0; right:0; bottom:0; background: linear-gradient(rgba(11,28,45,0.3), rgba(11,28,45,0.8));"></div>
                <div class="container fade-in text-white" style="position: relative; z-index: 2;">
                    <div style="background: var(--color-accent); color: var(--color-white); display: inline-block; padding: 5px 15px; border-radius: 20px; font-weight: 500; font-size: 0.9rem; margin-bottom: 20px;">
                        ${pkg.duration} • ${pkg.groupSize || ''}
                    </div>
                    <h1 style="font-size: clamp(2.5rem, 4vw, 4rem); margin-bottom: 10px; text-shadow: 0 4px 15px rgba(0,0,0,0.4);">${pkg.title}</h1>
                    <p style="font-size: 1.2rem; font-weight: 300; letter-spacing: 1px;">${pkg.subtitle}</p>
                </div>
            </div>

            <section class="section">
                <div class="container" style="display: grid; grid-template-columns: 2fr 1fr; gap: 50px;">
                    <!-- Left: Details -->
                    <div class="package-content">
                        <!-- Overview -->
                        <div class="fade-in" style="margin-bottom: 40px; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 20px;">
                            <div>
                                <h2 style="font-size: 2rem; margin-bottom: 20px;">Overview</h2>
                                <p style="font-size: 1.05rem; line-height: 1.8; color: var(--color-text-main);">${pkg.overview}</p>
                            </div>
                            <button id="download-brochure-btn" class="btn btn-outline-dark" style="display: flex; gap: 8px; align-items: center; white-space: nowrap;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                                Download Brochure (PDF)
                            </button>
                        </div>

                        <!-- Your Holiday Includes -->
                        <div class="fade-in" style="margin-bottom: 40px; background: var(--color-bg-light); padding: 30px; border-radius: 8px;">
                            <h3 style="font-size: 1.5rem; margin-bottom: 20px;">Your Holiday Includes</h3>
                            <ul style="list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">
                                ${pkg.includes.map(h => `<li style="margin-bottom: 5px; display: flex; gap: 10px;"><span style="color: var(--color-accent);">✓</span> ${h}</li>`).join('')}
                            </ul>
                        </div>

                        <!-- Details Grid -->
                        <div class="fade-in" style="margin-bottom: 40px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px;">
                            <!-- Accommodation -->
                            <div>
                                <h3 style="font-size: 1.3rem; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                    🏨 Accommodation
                                </h3>
                                <ul style="list-style: none;">
                                    ${pkg.accommodation.map(acc => `<li style="margin-bottom: 8px; font-size: 1rem; color: var(--color-text-main);">• ${acc}</li>`).join('')}
                                </ul>
                            </div>
                            
                            <!-- Meals -->
                            <div>
                                <h3 style="font-size: 1.3rem; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                    🍽️ Meals
                                </h3>
                                <ul style="list-style: none;">
                                    ${pkg.meals.map(meal => `<li style="margin-bottom: 8px; font-size: 1rem; color: var(--color-text-main);">• ${meal}</li>`).join('')}
                                </ul>
                            </div>

                            <!-- Transport -->
                            <div>
                                <h3 style="font-size: 1.3rem; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                    🚗 Transport
                                </h3>
                                <ul style="list-style: none;">
                                    ${pkg.transport.map(trans => `<li style="margin-bottom: 8px; font-size: 1rem; color: var(--color-text-main);">• ${trans}</li>`).join('')}
                                </ul>
                            </div>

                            <!-- Sightseeing (If provided separately) -->
                            ${pkg.sightseeing && pkg.sightseeing.length > 0 ? `
                            <div>
                                <h3 style="font-size: 1.3rem; margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                    🏛️ Sightseeing
                                </h3>
                                <ul style="list-style: none;">
                                    ${pkg.sightseeing.map(sight => `<li style="margin-bottom: 8px; font-size: 1rem; color: var(--color-text-main);">• ${sight}</li>`).join('')}
                                </ul>
                            </div>
                            ` : ''}
                        </div>

                        <!-- Peace of Mind / ATOL -->
                        ${pkg.atol ? `
                        <div class="fade-in" style="margin-bottom: 40px; padding: 25px; border: 1px solid var(--color-accent); border-radius: 8px; position: relative;">
                            <div style="position: absolute; top: -15px; left: 20px; background: var(--color-white); padding: 0 10px; color: var(--color-primary); font-weight: 600;">Peace of Mind</div>
                            <p style="font-size: 1.05rem; color: var(--color-text-main); display: flex; align-items: center; gap: 15px;">
                                <span style="font-size: 2rem;">🛡️</span>
                                <span>Fully ATOL protected for complete financial security. Book with confidence.</span>
                            </p>
                        </div>
                        ` : ''}

                        <!-- Call to Action -->
                        <div class="fade-in" style="margin-top: 50px; text-align: center; border-top: 1px solid var(--color-border); padding-top: 40px;">
                            <h3 style="font-size: 1.8rem; margin-bottom: 20px;">Ready to start planning?</h3>
                            <button id="cta-scroll-btn" class="btn btn-primary" style="font-size: 1.1rem; padding: 15px 40px;">ENQUIRE NOW</button>
                        </div>
                    </div>

                    <!-- Right: Sticky Form -->
                    <div class="package-sidebar" style="position: relative;">
                        <div id="sticky-form-container" style="position: sticky; top: 120px;">
                            ${EnquiryForm.render()}
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Mobile adjustments -->
            <style>
                @media (max-width: 991px) {
                    .container {
                        grid-template-columns: 1fr !important;
                    }
                    .package-sidebar {
                        margin-top: 40px;
                    }
                }
            </style>
        `;
    },
    afterRender: () => {
        if (EnquiryForm.afterRender) {
            EnquiryForm.afterRender();

            // Pre-fill package interest if matching exactly
            const select = document.getElementById('package_interest');
            const pkgTitle = packageDB[getPackagePath()]?.title;

            if (select && pkgTitle) {
                // Determine if we need to add standard package titles dynamically, or just select
                const options = Array.from(select.options);
                const match = options.find(opt => opt.text.toUpperCase().includes(pkgTitle) || opt.value.toUpperCase().includes(pkgTitle));
                if (match) {
                    match.selected = true;
                }
            }
        }

        // Handle CTA Button Click to scroll to form
        const scrollBtn = document.getElementById('cta-scroll-btn');
        if (scrollBtn) {
            scrollBtn.addEventListener('click', () => {
                const formContainer = document.getElementById('sticky-form-container');
                if (formContainer) {
                    formContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Optional: highlight form slightly
                    const formBox = formContainer.querySelector('.enquiry-form-container');
                    if (formBox) {
                        formBox.style.boxShadow = '0 0 20px rgba(230, 48, 70, 0.3)';
                        setTimeout(() => formBox.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)', 1500);
                    }
                }
            });
        }

        // Handle PDF Brochure Download Popup
        const downloadBtn = document.getElementById('download-brochure-btn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                const element = document.querySelector('.package-content');

                // Temporarily hide CTA button from PDF
                const ctaBlock = element.querySelector('#cta-scroll-btn').parentElement;
                const originalDisplay = ctaBlock.style.display;
                ctaBlock.style.display = 'none';

                // Temporarily hide the download button itself from PDF
                const origBtnDisplay = downloadBtn.style.display;
                downloadBtn.style.display = 'none';

                const pkgTitle = packageDB[getPackagePath()]?.title || 'Ashfield_Travel_Brochure';
                const filename = pkgTitle.replaceAll(' ', '_').toLowerCase() + '_brochure.pdf';

                const opt = {
                    margin: 15,
                    filename: filename,
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2, useCORS: true },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
                };

                // Add header to PDF content dynamically
                const headerHTML = document.createElement('div');
                headerHTML.innerHTML = `<h1 style="color: #5664A3; font-family: 'Cormorant Garamond', serif; border-bottom: 2px solid #5664A3; padding-bottom: 10px; margin-bottom: 20px;">${pkgTitle} Brochure</h1>`;
                element.insertBefore(headerHTML, element.firstChild);

                downloadBtn.innerHTML = 'Generating PDF...';
                downloadBtn.style.display = origBtnDisplay; // show it as generating (but outside pdf range actually it's inside, wait)

                // Wait, downloadBtn is inside .package-content! Keep it hidden during generation
                downloadBtn.style.display = 'none';

                // Use html2pdf
                html2pdf().set(opt).from(element).save().then(() => {
                    // Restore original state
                    ctaBlock.style.display = originalDisplay;
                    downloadBtn.style.display = origBtnDisplay;
                    downloadBtn.innerHTML = `
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Download Brochure (PDF)
                    `;
                    element.removeChild(headerHTML);
                }).catch(err => {
                    console.error("PDF Generation error", err);
                    ctaBlock.style.display = originalDisplay;
                    downloadBtn.style.display = origBtnDisplay;
                    downloadBtn.innerHTML = 'Error generating PDF';
                    element.removeChild(headerHTML);
                });
            });
        }
    }
};

export default PackageDetail;
