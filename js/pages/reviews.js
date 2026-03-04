const ReviewsPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in text-white">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Guest Reviews</h1>
                <p style="font-size: 1.1rem; max-width: 700px; margin: 0 auto; color: rgba(255,255,255,0.8);">Read what our clients have to say about their Ashfield Travel experience.</p>
            </div>
        </div>

        <section class="section">
            <div class="container">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
                    <!-- Review 1 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; position: relative;">
                        <div style="color: var(--color-accent); font-size: 1.2rem; margin-bottom: 15px;">★★★★★</div>
                        <h3 style="font-size: 1.3rem; margin-bottom: 15px;">"Flawless from start to finish"</h3>
                        <p style="color: var(--color-text-main); font-style: italic; margin-bottom: 20px; line-height: 1.6;">
                            Ashfield Travel organized the most incredible 2-week trip to Kerala for our family. Everything from the private chauffeur to the houseboat stay in Alleppey was flawless. The premium hotels they recommended were exceptional. Highly recommended for any UK family looking for a stress-free Indian holiday.
                        </p>
                        <div style="font-weight: 600; color: var(--color-primary);">Sarah & James T.</div>
                        <div style="font-size: 0.85rem; color: var(--color-text-muted);">Travelled to Kerala, Feb 2023</div>
                    </div>

                    <!-- Review 2 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; position: relative;">
                        <div style="color: var(--color-accent); font-size: 1.2rem; margin-bottom: 15px;">★★★★★</div>
                        <h3 style="font-size: 1.3rem; margin-bottom: 15px;">"The driver made the trip"</h3>
                        <p style="color: var(--color-text-main); font-style: italic; margin-bottom: 20px; line-height: 1.6;">
                            Our Golden Triangle tour was mesmerizing. The standout feature of booking with Ashfield was our private driver, Raj. He was incredibly safe, always had cold bottled water ready, and navigated the crazy Indian traffic with ease while we relaxed in AC comfort. The hotels in Jaipur were breathtaking.
                        </p>
                        <div style="font-weight: 600; color: var(--color-primary);">Michael W. & Family</div>
                        <div style="font-size: 0.85rem; color: var(--color-text-muted);">Travelled to Rajasthan, Oct 2023</div>
                    </div>

                    <!-- Review 3 -->
                    <div class="fade-in" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; position: relative;">
                        <div style="color: var(--color-accent); font-size: 1.2rem; margin-bottom: 15px;">★★★★★</div>
                        <h3 style="font-size: 1.3rem; margin-bottom: 15px;">"Total peace of mind"</h3>
                        <p style="color: var(--color-text-main); font-style: italic; margin-bottom: 20px; line-height: 1.6;">
                            As a retired couple visiting India for the first time, we were apprehensive. The UK team spent hours on the phone with us designing a custom itinerary that wasn't too rushed. Having 24/7 support via WhatsApp while we were there was incredibly reassuring.
                        </p>
                        <div style="font-weight: 600; color: var(--color-primary);">Alan & Margaret H.</div>
                        <div style="font-size: 0.85rem; color: var(--color-text-muted);">Travelled to The South, Jan 2024</div>
                    </div>
                </div>
            </div>
        </section>
    `,
    afterRender: () => { }
};

export default ReviewsPage;
