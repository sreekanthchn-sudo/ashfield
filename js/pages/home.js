import PackageCard from '../components/package-card.js';

import { allPackages } from '../data/packages.js';

const HomePage = {
    render: async () => `
        <!-- Hero Section -->
        <section class="hero" style="position: relative; height: 90vh; display: flex; align-items: center; background: url('https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2070&auto=format&fit=crop') center/cover no-repeat;">
            <div style="position: absolute; top:0; left:0; right:0; bottom:0; background: linear-gradient(to bottom, rgba(11,28,45,0.4) 0%, rgba(11,28,45,0.7) 100%);"></div>
            
            <div class="container fade-in text-white" style="position: relative; z-index: 2; text-align: center; max-width: 1000px; width: 100%;">
                <h1 style="font-family: var(--font-heading); font-style: normal; font-weight: 400; font-size: clamp(3rem, 6vw, 5.5rem); margin-bottom: 0.5rem; text-shadow: 0 4px 20px rgba(0,0,0,0.5); line-height: 1.1;">For life's greatest journeys</h1>
                <p style="font-size: clamp(1.1rem, 2vw, 1.4rem); font-weight: 300; margin-bottom: 2.5rem; letter-spacing: 0.5px; opacity: 0.9;">Leisurely & flexible escorted tours to India and Kerala</p>
                <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn" style="background: rgba(0,0,0,0.4); color: white; border: 1px solid rgba(255,255,255,0.2); border-radius: 30px; padding: 10px 24px; text-transform: none; display: flex; gap: 10px; align-items: center; backdrop-filter: blur(5px);">
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        Discover the difference
                    </button>
                </div>
            </div>

            <!-- Floating Search Bar Overlay -->
            <div style="position: absolute; bottom: -50px; left: 50%; transform: translateX(-50%); width: 90%; max-width: 1100px; background: var(--color-white); border-radius: 8px; padding: 15px 30px; box-shadow: 0 15px 40px rgba(0,0,0,0.15); z-index: 10; display: flex; flex-wrap: wrap; gap: 20px; align-items: center;">
                
                <!-- Destination Select -->
                <div style="flex: 1; min-width: 200px; padding-right: 20px; border-right: 1px solid var(--color-border); display: flex; align-items: center; gap: 15px;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: var(--color-text-muted);"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <div style="flex-grow: 1;">
                        <span style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 600; letter-spacing: 1px; display: block; margin-bottom: 2px;">Destination</span>
                        <select style="width: 100%; border: none; font-size: 1.05rem; color: var(--color-text-main); background: transparent; outline: none; cursor: pointer; padding: 0;">
                            <option value="all">Any destination</option>
                            <option value="kerala">Kerala</option>
                            <option value="north">The Golden Triangle</option>
                            <option value="dubai">Dubai & Emirates</option>
                        </select>
                    </div>
                </div>

                <!-- Tour Type Select -->
                <div style="flex: 1; min-width: 200px; padding-right: 20px; display: flex; align-items: center; gap: 15px;">
                    <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" style="color: var(--color-text-muted);"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <div style="flex-grow: 1;">
                        <span style="font-size: 0.75rem; color: var(--color-text-muted); text-transform: uppercase; font-weight: 600; letter-spacing: 1px; display: block; margin-bottom: 2px;">Departing</span>
                        <select style="width: 100%; border: none; font-size: 1.05rem; color: var(--color-text-main); background: transparent; outline: none; cursor: pointer; padding: 0;">
                            <option value="all">All dates</option>
                            <option value="2025">2025</option>
                            <option value="2026">2026</option>
                        </select>
                    </div>
                </div>

                <!-- Actions -->
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    <a href="/packages" class="btn" style="background: var(--color-primary); color: white; padding: 14px 30px; border-radius: 4px; border: none; font-weight: 500;">Search</a>
                    <a href="/contact" class="btn" style="background: transparent; color: var(--color-primary); border: 1px solid var(--color-primary); padding: 14px 30px; border-radius: 4px; font-weight: 500;">Request a brochure <span style="margin-left:8px;">&rarr;</span></a>
                </div>
            </div>
        </section>
        
        <!-- Add spacer to account for absolute overlay -->
        <div style="height: 60px; background: var(--color-bg-light);"></div>

        <!-- Featured Packages Section -->
        <section class="section section-bg-light">
            <div class="container">
                <div class="text-center fade-in" style="margin-bottom: 50px;">
                    <h2 style="font-size: 2.5rem;">Handpicked Premium Journeys</h2>
                    <p style="color: var(--color-text-muted); max-width: 600px; margin: 0 auto;">Discover our most popular itineraries carefully crafted for discerning UK travellers looking for authentic Indian experiences.</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 40px;">
                    ${allPackages.slice(0, 4).map(pkg => PackageCard.render(pkg)).join('')}
                </div>
                
                <div class="text-center" style="margin-top: 50px;">
                    <a href="/packages" class="btn btn-outline-dark">View All Packages</a>
                </div>
            </div>
        </section>

        <!-- The Ashfield Travel Difference -->
        <section class="section section-cream">
            <div class="container">
                <div style="display: flex; flex-wrap: wrap; gap: 60px; align-items: flex-start;">
                    
                    <!-- Left Column: Title -->
                    <div class="fade-in" style="flex: 1; min-width: 300px; position: sticky; top: 120px;">
                        <h2 style="font-family: var(--font-heading); font-size: clamp(3rem, 5vw, 4.5rem); font-weight: 400; line-height: 1.1; color: var(--color-text-main); margin-bottom: 20px;">
                            The Ashfield<br>Travel<br>difference...
                        </h2>
                    </div>
                    
                    <!-- Right Column: List -->
                    <div style="flex: 1.5; min-width: 300px; padding-top: 10px;">
                        <!-- Item 1 -->
                        <div class="fade-in" style="display: flex; gap: 25px; margin-bottom: 50px;">
                            <div style="flex-shrink: 0; width: 32px; height: 32px; border: 1px solid var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-accent);">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <div>
                                <h3 style="font-family: var(--font-heading); font-style: italic; font-size: 2.2rem; font-weight: 300; margin-bottom: 15px; color: var(--color-text-main);">Specialists in the extraordinary</h3>
                                <p style="font-size: 1.05rem; font-weight: 300; line-height: 1.8; color: var(--color-text-main);">We craft extraordinary, private tours to the most iconic destinations across India and Kerala. Our dedicated specialists ensure every aspect of your journey is flawlessly orchestrated for a truly premium experience.</p>
                            </div>
                        </div>

                        <!-- Item 2 -->
                        <div class="fade-in" style="display: flex; gap: 25px; margin-bottom: 50px;">
                            <div style="flex-shrink: 0; width: 32px; height: 32px; border: 1px solid var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-accent);">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <div>
                                <h3 style="font-family: var(--font-heading); font-style: italic; font-size: 2.2rem; font-weight: 300; margin-bottom: 15px; color: var(--color-text-main);">Handpicked, luxury accommodation</h3>
                                <p style="font-size: 1.05rem; font-weight: 300; line-height: 1.8; color: var(--color-text-main);">You can relax knowing you are staying at the finest properties. From exquisite Taj hotels to heritage palaces and boutique retreats, our philosophy is simple – uncompromising quality at every step.</p>
                            </div>
                        </div>

                        <!-- Item 3 -->
                        <div class="fade-in" style="display: flex; gap: 25px;">
                            <div style="flex-shrink: 0; width: 32px; height: 32px; border: 1px solid var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-accent);">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <div>
                                <h3 style="font-family: var(--font-heading); font-style: italic; font-size: 2.2rem; font-weight: 300; margin-bottom: 15px; color: var(--color-text-main);">100% financial protection</h3>
                                <p style="font-size: 1.05rem; font-weight: 300; line-height: 1.8; color: var(--color-text-main);">Book in complete confidence knowing your money is 100% safe. All Ashfield Travel bookings made by UK residents are fully bonded by the Civil Aviation Authority (ATOL number 12345).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- How It Works (3 Steps) -->
        <section class="section section-primary text-center">
            <div class="container">
                <h2 style="font-size: 2.5rem; margin-bottom: 50px;">How It Works</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px; position: relative;">
                    <div class="fade-in">
                        <div style="width: 60px; height: 60px; background: var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; margin: 0 auto 20px auto;">1</div>
                        <h3 style="font-size: 1.3rem;">Request a Quote</h3>
                        <p style="opacity: 0.8; font-size: 0.95rem;">Tell us your preferences, travel dates, and interests via our online form or phone.</p>
                    </div>
                    <div class="fade-in">
                        <div style="width: 60px; height: 60px; background: var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; margin: 0 auto 20px auto;">2</div>
                        <h3 style="font-size: 1.3rem;">Get Your Itinerary</h3>
                        <p style="opacity: 0.8; font-size: 0.95rem;">Our experts will craft a personalized itinerary with handpicked hotels and send it to you.</p>
                    </div>
                    <div class="fade-in">
                        <div style="width: 60px; height: 60px; background: var(--color-accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; font-weight: bold; margin: 0 auto 20px auto;">3</div>
                        <h3 style="font-size: 1.3rem;">Book & Travel</h3>
                        <p style="opacity: 0.8; font-size: 0.95rem;">Secure your booking and enjoy a seamless, premium holiday experience in India.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section class="section section-bg-light">
            <div class="container text-center">
                <h2 style="font-size: 2.5rem; margin-bottom: 40px; fade-in">What Our Clients Say</h2>
                <div class="fade-in" style="max-width: 800px; margin: 0 auto; background: var(--color-white); padding: 40px; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); position: relative;">
                    <div style="font-size: 4rem; color: var(--color-accent); opacity: 0.3; position: absolute; top: 10px; left: 20px; font-family: serif;">"</div>
                    <p style="font-size: 1.1rem; font-style: italic; margin-bottom: 20px; position: relative; z-index: 1;">
                        Ashfield Travel organized the most incredible 2-week trip to Kerala for our family. Everything from the private chauffeur to the houseboat stay in Alleppey was flawless. The premium hotels they recommended were exceptional. Highly recommended for any UK family looking for a stress-free Indian holiday.
                    </p>
                    <div style="font-weight: 600; color: var(--color-primary);">— Sarah & James T. (London)</div>
                    <div style="color: var(--color-accent); margin-top: 10px;">★★★★★</div>
                </div>
            </div>
        </section>
    `,
    afterRender: () => { }
};

export default HomePage;
