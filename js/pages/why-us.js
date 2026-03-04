const WhyUsPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in text-white">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Why Book With Us?</h1>
                <p style="font-size: 1.1rem; max-width: 700px; margin: 0 auto; color: rgba(255,255,255,0.8);">Your trusted UK partner for unparalleled luxury travel experiences in India and Kerala.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <div class="fade-in text-center" style="max-width: 800px; margin: 0 auto 60px auto;">
                    <h2 style="font-size: 2.2rem; margin-bottom: 20px;">The Ashfield Standard</h2>
                    <p style="font-size: 1.1rem; color: var(--color-text-muted);">
                        Booking a holiday to India should be an exciting and stress-free experience. As a UK-based specialist, we bridge the gap between British travel standards and authentic Indian experiences. We don't just sell tours; we carefully design luxury journeys that we have personally vetted.
                    </p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px;">
                    <!-- Reason 1 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 3rem; margin-bottom: 20px;">🇬🇧</div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 15px;">UK-Based Expertise</h3>
                        <p style="color: var(--color-text-muted);">Speak directly to our UK consultants who understand exactly what British travellers expect in terms of luxury, hygiene, and service standards.</p>
                    </div>

                    <!-- Reason 2 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 3rem; margin-bottom: 20px;">🛡️</div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 15px;">100% Financial Protection</h3>
                        <p style="color: var(--color-text-muted);">We are fully ATOL protected. When you book with a UK agency like us, your money is completely safe and financially protected under UK law.</p>
                    </div>

                    <!-- Reason 3 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 3rem; margin-bottom: 20px;">⭐</div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 15px;">Handpicked Luxury</h3>
                        <p style="color: var(--color-text-muted);">From heritage palaces in Rajasthan to high-end houseboats in Kerala—our directors personally visit and vet every 4-star and 5-star hotel we recommend.</p>
                    </div>

                    <!-- Reason 4 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; text-align: center;">
                        <div style="font-size: 3rem; margin-bottom: 20px;">🚗</div>
                        <h3 style="font-size: 1.5rem; margin-bottom: 15px;">Private chauffeur</h3>
                        <p style="color: var(--color-text-muted);">Say goodbye to crowded coaches. You will have a private, sanitized, air-conditioned vehicle and a dedicated professional driver throughout your journey.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call to Action -->
        <section class="section section-primary text-center">
            <div class="container fade-in">
                <h2 style="font-size: 2.5rem; margin-bottom: 20px;">Ready to start planning?</h2>
                <p style="font-size: 1.1rem; color: rgba(255,255,255,0.8); margin-bottom: 40px; max-width: 600px; margin-left: auto; margin-right: auto;">Our travel advisors are ready to craft the perfect bespoke itinerary for you.</p>
                <a href="/contact" class="btn btn-outline">Request a Callback</a>
            </div>
        </section>
    `,
    afterRender: () => { }
};

export default WhyUsPage;
