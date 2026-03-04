const FAQsPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Frequently Asked Questions</h1>
                <p style="font-size: 1.1rem; max-width: 700px; margin: 0 auto; color: rgba(255,255,255,0.8);">Everything you need to know about booking and travelling to India with us.</p>
            </div>
        </div>

        <section class="section">
            <div class="container" style="max-width: 800px;">
                <div class="faq-list fade-in">
                    
                    <div class="faq-item" style="border-bottom: 1px solid var(--color-border); padding: 25px 0;">
                        <h3 style="font-size: 1.2rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" class="faq-question">
                            Are your holidays ATOL protected?
                            <span style="font-size: 1.5rem; transition: transform 0.3s;" class="icon">+</span>
                        </h3>
                        <div class="faq-answer" style="display: none; padding-top: 15px; color: var(--color-text-muted); line-height: 1.6;">
                            Yes, absolutely. All package holidays booked with Ashfield Travel are fully ATOL protected, ensuring your money is completely safe under UK financial protection regulations.
                        </div>
                    </div>

                    <div class="faq-item" style="border-bottom: 1px solid var(--color-border); padding: 25px 0;">
                        <h3 style="font-size: 1.2rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" class="faq-question">
                            Are the tours private or group-based?
                            <span style="font-size: 1.5rem; transition: transform 0.3s;" class="icon">+</span>
                        </h3>
                        <div class="faq-answer" style="display: none; padding-top: 15px; color: var(--color-text-muted); line-height: 1.6;">
                            We specialise entirely in 100% private, tailor-made tours. You will not be sharing your vehicle or guide with strangers. You will have your own dedicated, air-conditioned vehicle and private chauffeur for the entire trip.
                        </div>
                    </div>

                    <div class="faq-item" style="border-bottom: 1px solid var(--color-border); padding: 25px 0;">
                        <h3 style="font-size: 1.2rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" class="faq-question">
                            When is the best time to visit India and Kerala?
                            <span style="font-size: 1.5rem; transition: transform 0.3s;" class="icon">+</span>
                        </h3>
                        <div class="faq-answer" style="display: none; padding-top: 15px; color: var(--color-text-muted); line-height: 1.6;">
                            Generally, the best time to visit most parts of India, including Kerala and Rajasthan, is during the cooler, drier months from October to March. Temperatures are pleasant for sightseeing. We usually avoid recommending travel during the peak monsoon (July-August) unless you specifically want to experience the lush greenery or Ayurvedic retreats in Kerala.
                        </div>
                    </div>

                    <div class="faq-item" style="border-bottom: 1px solid var(--color-border); padding: 25px 0;">
                        <h3 style="font-size: 1.2rem; cursor: pointer; display: flex; justify-content: space-between; align-items: center;" class="faq-question">
                            Do I need a Visa for India?
                            <span style="font-size: 1.5rem; transition: transform 0.3s;" class="icon">+</span>
                        </h3>
                        <div class="faq-answer" style="display: none; padding-top: 15px; color: var(--color-text-muted); line-height: 1.6;">
                            Yes, UK citizens require a visa to enter India. Fortunately, the e-Visa system is straightforward and can be applied for online. Our travel consultants will provide you with full guidance on how to submit your e-Visa application once your trip is booked.
                        </div>
                    </div>

                </div>
                
                <div class="text-center" style="margin-top: 50px;">
                    <p style="margin-bottom: 20px;">Still have questions?</p>
                    <a href="/contact" class="btn btn-primary">Contact Us</a>
                </div>
            </div>
        </section>
    `,
    afterRender: () => {
        const questions = document.querySelectorAll('.faq-question');
        questions.forEach(q => {
            q.addEventListener('click', () => {
                const answer = q.nextElementSibling;
                const icon = q.querySelector('.icon');

                if (answer.style.display === 'none') {
                    answer.style.display = 'block';
                    icon.style.transform = 'rotate(45deg)';
                } else {
                    answer.style.display = 'none';
                    icon.style.transform = 'rotate(0)';
                }
            });
        });
    }
};

export default FAQsPage;
