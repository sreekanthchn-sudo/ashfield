const DestinationsPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in text-white">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Discover India & Kerala</h1>
                <p style="font-size: 1.1rem; max-width: 700px; margin: 0 auto; color: rgba(255,255,255,0.8);">Uncover the magic, spirituality, and luxury of the subcontinent with our expert-crafted destination guides.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <!-- Kerala -->
                <div class="destination-block fade-in" style="display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; margin-bottom: 80px;">
                    <div class="dest-image" style="border-radius: 8px; overflow: hidden; height: 400px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                        <img src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2069&auto=format&fit=crop" style="width: 100%; height: 100%; object-fit: cover;" alt="Kerala Backwaters">
                    </div>
                    <div class="dest-content">
                        <span style="color: var(--color-accent); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">God's Own Country</span>
                        <h2 style="font-size: 2.5rem; margin-top: 10px; margin-bottom: 20px;">Kerala</h2>
                        <p style="color: var(--color-text-muted); margin-bottom: 20px; font-size: 1.05rem;">
                            A pristine tropical paradise in South India, renowned for its palm-lined beaches, tranquil network of backwaters, and the rolling tea-covered hills of the Western Ghats.
                        </p>
                        <p style="color: var(--color-text-muted); margin-bottom: 30px; font-size: 1.05rem;">
                            Highlights include cruising in luxury private houseboats in Alleppey, spotting wild elephants in Periyar National Park, and relaxing in world-class wellness and Ayurveda retreats.
                        </p>
                        <a href="/packages?dest=kerala" class="btn btn-outline-dark">View Kerala Packages</a>
                    </div>
                </div>

                <!-- Golden Triangle -->
                <div class="destination-block direction-reverse fade-in" style="display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; margin-bottom: 80px;">
                    <div class="dest-content">
                        <span style="color: var(--color-accent); font-weight: 600; text-transform: uppercase; letter-spacing: 2px; font-size: 0.85rem;">The Royal Heritage</span>
                        <h2 style="font-size: 2.5rem; margin-top: 10px; margin-bottom: 20px;">The Golden Triangle</h2>
                        <p style="color: var(--color-text-muted); margin-bottom: 20px; font-size: 1.05rem;">
                            The archetypal introduction to India's rich history, covering the capital city of Delhi, the romantic grandeur of Agra, and the glorious Rajput heritage of Jaipur.
                        </p>
                        <p style="color: var(--color-text-muted); margin-bottom: 30px; font-size: 1.05rem;">
                            Marvel at the unworldly beauty of the Taj Mahal at sunrise, explore the sprawling courtyards of the Amber Fort, and stay in opulent, converted royal palaces.
                        </p>
                        <a href="/packages?dest=golden-triangle" class="btn btn-outline-dark">View Golden Triangle Packages</a>
                    </div>
                    <div class="dest-image" style="border-radius: 8px; overflow: hidden; height: 400px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); grid-column: 2; grid-row: 1;">
                        <img src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop" style="width: 100%; height: 100%; object-fit: cover;" alt="Taj Mahal, Agra">
                    </div>
                </div>
            </div>
        </section>
        
        <style>
            @media (max-width: 768px) {
                .destination-block, .destination-block.direction-reverse {
                    grid-template-columns: 1fr !important;
                }
                .destination-block.direction-reverse .dest-image {
                    grid-column: 1 !important;
                    grid-row: 1 !important;
                }
                .destination-block.direction-reverse .dest-content {
                    grid-column: 1 !important;
                    grid-row: 2 !important;
                }
            }
        </style>
    `,
    afterRender: () => { }
};

export default DestinationsPage;
