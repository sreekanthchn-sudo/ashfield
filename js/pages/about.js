const AboutPage = {
    render: async () => `
        <div class="page-header" style="background: url('https://images.unsplash.com/photo-1593693397690-362cb9666cb3?q=80&w=2069&auto=format&fit=crop') center/cover no-repeat; height: 50vh; position: relative; display: flex; align-items: center; justify-content: center; text-align: center;">
            <div style="position: absolute; top:0; left:0; right:0; bottom:0; background: rgba(11,28,45,0.7);"></div>
            <div class="container fade-in text-white" style="position: relative; z-index: 2;">
                <h1 style="font-size: 3.5rem; margin-bottom: 10px;">About Ashfield Travel</h1>
                <p style="font-size: 1.2rem; font-weight: 300; letter-spacing: 1px;">Crafting uncompromised luxury holidays to India since 2012.</p>
            </div>
        </div>

        <section class="section">
            <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center;">
                <div class="fade-in">
                    <h2 style="font-size: 2.2rem; margin-bottom: 20px;">Our Story</h2>
                    <p style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-main); margin-bottom: 20px;">
                        Founded by two passionate British-Indian travellers, Ashfield Travel was built on a simple premise: India is arguably the most enchanting destination on Earth, but navigating its complexities requires genuine expertise.
                    </p>
                    <p style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-main); margin-bottom: 20px;">
                        We realized that UK families, couples, and retirees often struggle to find trusted partners who understand exactly what British standards of luxury entail. 
                    </p>
                    <p style="font-size: 1.1rem; line-height: 1.8; color: var(--color-text-main);">
                        Over the past decade, we have established a robust network of the finest hoteliers, the safest drivers, and the most knowledgeable English-speaking guides across India. Our mission is to strip away the stress, leaving you to experience the pure magic of the subcontinent.
                    </p>
                </div>
                <div class="fade-in" style="border-radius: 8px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                    <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=2071&auto=format&fit=crop" style="width: 100%; height: auto;" alt="Taj Mahal">
                </div>
            </div>
        </section>
        
        <style>
            @media (max-width: 768px) {
                .container { grid-template-columns: 1fr !important; }
            }
        </style>
    `,
    afterRender: () => { }
};

export default AboutPage;
