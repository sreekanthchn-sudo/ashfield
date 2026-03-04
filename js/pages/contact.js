import EnquiryForm from '../components/enquiry-form.js';

const ContactPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in text-white">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Contact Us</h1>
                <p style="font-size: 1.1rem; max-width: 700px; margin: 0 auto; color: rgba(255,255,255,0.8);">Get in touch with our UK-based India travel specialists.</p>
            </div>
        </div>

        <section class="section">
            <div class="container" style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 60px;">
                
                <!-- Contact Info -->
                <div class="fade-in">
                    <h2 style="font-size: 2rem; margin-bottom: 20px;">We're Here to Help</h2>
                    <p style="font-size: 1.05rem; color: var(--color-text-muted); margin-bottom: 40px;">Whether you're ready to book, or just starting to look, our team is happy to chat and provide some ideas for your ideal itinerary.</p>
                    
                    <div style="margin-bottom: 30px; display: flex; gap: 20px; align-items: flex-start;">
                        <div style="width: 50px; height: 50px; background: var(--color-bg-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">📞</div>
                        <div>
                            <h4 style="font-size: 1.2rem; margin-bottom: 5px; color: var(--color-primary);">Phone</h4>
                            <a href="tel:+442012345678" style="font-size: 1.1rem; color: var(--color-text-main); font-weight: 500;">+44 20 1234 5678</a>
                            <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-top: 5px;">Mon - Fri, 9am - 6pm (UK Time)</p>
                        </div>
                    </div>

                    <div style="margin-bottom: 30px; display: flex; gap: 20px; align-items: flex-start;">
                        <div style="width: 50px; height: 50px; background: var(--color-bg-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">✉️</div>
                        <div>
                            <h4 style="font-size: 1.2rem; margin-bottom: 5px; color: var(--color-primary);">Email</h4>
                            <a href="mailto:hello@ashfieldtravel.co.uk" style="font-size: 1.1rem; color: var(--color-accent); font-weight: 500;">hello@ashfieldtravel.co.uk</a>
                        </div>
                    </div>

                    <div style="margin-bottom: 30px; display: flex; gap: 20px; align-items: flex-start;">
                        <div style="width: 50px; height: 50px; background: var(--color-bg-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">💬</div>
                        <div>
                            <h4 style="font-size: 1.2rem; margin-bottom: 5px; color: var(--color-primary);">WhatsApp</h4>
                            <a href="https://wa.me/442012345678" target="_blank" style="font-size: 1.1rem; color: #25D366; font-weight: 500;">Chat on WhatsApp</a>
                        </div>
                    </div>
                </div>

                <!-- Form -->
                <div class="fade-in">
                    ${EnquiryForm.render()}
                </div>
            </div>
        </section>

        <style>
            @media (max-width: 991px) {
                .container { grid-template-columns: 1fr !important; }
            }
        </style>
    `,
    afterRender: () => {
        if (EnquiryForm.afterRender) {
            EnquiryForm.afterRender();
        }
    }
};

export default ContactPage;
