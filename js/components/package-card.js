const PackageCard = {
    render: (pkg) => `
        <a href="${pkg.link}" class="package-card fade-in" style="display: block; position: relative; border-radius: 12px; overflow: hidden; height: 380px; text-decoration: none; box-shadow: 0 4px 20px rgba(0,0,0,0.08); transition: transform var(--transition-normal);">
            <!-- Background Image -->
            <img src="${pkg.image}" alt="${pkg.title}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; transition: transform var(--transition-slow); z-index: 1;">
            
            <!-- Dark Gradient Overlay -->
            <div style="position: absolute; bottom: 0; left: 0; width: 100%; height: 60%; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%); z-index: 2;"></div>
            
            <!-- Content -->
            <div class="package-content" style="position: absolute; bottom: 0; left: 0; width: 100%; padding: 30px; z-index: 3; display: flex; flex-direction: column; justify-content: flex-end; color: var(--color-white);">
                <!-- Top Badge (Optional, acting like 'Save up to...') -->
                <span style="font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; margin-bottom: 8px; opacity: 0.9;">
                    ${pkg.duration} • ${pkg.hotelType}
                </span>
                
                <!-- Title -->
                <h3 style="font-family: var(--font-heading); font-size: 2.2rem; font-weight: 400; color: var(--color-white); margin-bottom: 8px; line-height: 1.1; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">
                    ${pkg.title}
                </h3>
                
                <!-- Description -->
                <p style="font-size: 0.95rem; font-weight: 300; opacity: 0.9; margin-bottom: 0; max-width: 85%; text-shadow: 0 1px 3px rgba(0,0,0,0.5); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                    ${pkg.description || 'Experience the journey of a lifetime with our carefully crafted itinerary.'}
                </p>
                
                <!-- Circular Arrow Button -->
                <div style="position: absolute; bottom: 30px; right: 30px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.4); display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;" class="card-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </div>
            </div>
        </a>
        <style>
            .package-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 15px 35px rgba(0,0,0,0.15);
            }
            .package-card:hover img {
                transform: scale(1.05);
            }
            .package-card:hover .card-arrow {
                background: var(--color-accent);
                border-color: var(--color-accent);
            }
        </style>
    `
};

export default PackageCard;
