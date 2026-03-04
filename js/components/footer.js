import { getAssetPath } from '../router.js';

const Footer = {
    render: () => `
        <div class="section-primary section" style="padding: 60px 0 30px 0;">
            <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; margin-bottom: 40px;">
                <!-- Brand Info -->
                <div class="footer-col">
                    <a href="/" class="logo" style="margin-bottom: 30px; display: inline-block; background: var(--color-white); padding: 10px 15px; border-radius: 6px;">
                        <img src="${getAssetPath('assets/logo.png')}" alt="Ashfield Travel Logo" style="height: 90px; width: auto; object-fit: contain;">
                    </a>
                    <p style="color: var(--color-border); font-size: 0.95rem; margin-bottom: 20px;">
                        Premium, private, well-organised holidays to India and Kerala for UK customers. Tailor-made experiences with handpicked luxury hotels.
                    </p>
                </div>
                
                <!-- Quick Links -->
                <div class="footer-col" style="display: flex; flex-direction: column;">
                    <h3 style="font-size: 1.2rem; margin-bottom: 20px;">Explore</h3>
                    <a href="/destinations" style="color: var(--color-border); padding-bottom: 10px;">Destinations</a>
                    <a href="/packages" style="color: var(--color-border); padding-bottom: 10px;">Holiday Packages</a>
                    <a href="/why-us" style="color: var(--color-border); padding-bottom: 10px;">Why Book With Us</a>
                    <a href="/about" style="color: var(--color-border); padding-bottom: 10px;">About Us</a>
                </div>

                <!-- Support -->
                <div class="footer-col" style="display: flex; flex-direction: column;">
                    <h3 style="font-size: 1.2rem; margin-bottom: 20px;">Support</h3>
                    <a href="/faqs" style="color: var(--color-border); padding-bottom: 10px;">FAQs</a>
                    <a href="/contact" style="color: var(--color-border); padding-bottom: 10px;">Contact Us</a>
                    <a href="/privacy-policy" style="color: var(--color-border); padding-bottom: 10px;">Privacy Policy</a>
                </div>
                
                <!-- Contact Direct -->
                <div class="footer-col">
                    <h3 style="font-size: 1.2rem; margin-bottom: 20px;">Get in Touch</h3>
                    <p style="color: var(--color-border); display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                        📞 <a href="tel:+442012345678" style="color: var(--color-white); font-weight: 500;">+44 20 1234 5678</a>
                    </p>
                    <p style="color: var(--color-border); display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
                        ✉️ <a href="mailto:hello@ashfieldtravel.co.uk" style="color: var(--color-white); font-weight: 500;">hello@ashfieldtravel.co.uk</a>
                    </p>
                    <a href="/contact" class="btn btn-outline">Request Quote</a>
                </div>
            </div>
            
            <div class="container" style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; text-align: center;">
                <p style="color: var(--color-border); font-size: 0.85rem;">
                    &copy; ${new Date().getFullYear()} Ashfield Travel Ltd. Premium Holidays to India. All rights reserved.
                </p>
            </div>
        </div>
    `,
    afterRender: () => { }
};

export default Footer;
