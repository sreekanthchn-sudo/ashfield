const EnquiryForm = {
    render: () => `
        <div class="enquiry-form-wrapper" style="background: var(--color-bg-light); padding: 40px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
            <h3 style="margin-bottom: 20px; font-size: 1.8rem; border-bottom: 2px solid var(--color-accent); padding-bottom: 15px; display: inline-block;">Request a Custom Quote</h3>
            
            <form id="main-enquiry-form" style="display: flex; flex-direction: column; gap: 20px; margin-top: 20px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="name" style="font-weight: 500; font-size: 0.9rem;">Full Name *</label>
                        <input type="text" id="name" name="name" required style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body);">
                    </div>
                    
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="email" style="font-weight: 500; font-size: 0.9rem;">Email Address *</label>
                        <input type="email" id="email" name="email" required style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body);">
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="phone" style="font-weight: 500; font-size: 0.9rem;">Phone Number *</label>
                        <input type="tel" id="phone" name="phone" required style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body);">
                    </div>
                    
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="travel_month" style="font-weight: 500; font-size: 0.9rem;">Expected Travel Month</label>
                        <input type="month" id="travel_month" name="travel_month" style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body);">
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="passengers" style="font-weight: 500; font-size: 0.9rem;">Adults / Children</label>
                        <input type="text" id="passengers" name="passengers" placeholder="e.g. 2 Adults, 1 Child" style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body);">
                    </div>
                    
                    <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                        <label for="package_interest" style="font-weight: 500; font-size: 0.9rem;">Package Interest</label>
                        <select id="package_interest" name="package_interest" style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body); background-color: var(--color-white);">
                            <option value="">Not Sure Yet</option>
                            <option value="Golden Triangle Classic">Golden Triangle Classic</option>
                            <option value="Kerala Backwaters & Beach Escape">Kerala Backwaters & Beach Escape</option>
                            <option value="Dubai Luxury Experience">Dubai Luxury Experience</option>
                            <option value="Sikkim Himalayan Discovery">Sikkim Himalayan Discovery</option>
                            <option value="Ayurveda Wellness Retreat">Ayurveda Wellness Retreat</option>
                            <option value="Custom Itinerary">Build Custom Itinerary</option>
                        </select>
                    </div>
                </div>

                <div class="form-group" style="display: flex; flex-direction: column; gap: 8px;">
                    <label for="notes" style="font-weight: 500; font-size: 0.9rem;">Additional Notes or Requests</label>
                    <textarea id="notes" name="notes" rows="4" style="padding: 12px 15px; border: 1px solid var(--color-border); border-radius: 4px; font-family: var(--font-body); resize: vertical;"></textarea>
                </div>

                <button type="submit" class="btn btn-primary" style="align-self: flex-start; margin-top: 10px;">Send Request</button>
                <p id="form-feedback" style="display: none; margin-top: 10px; font-weight: 500; color: #25D366;"></p>
            </form>
        </div>
    `,
    afterRender: () => {
        const form = document.getElementById('main-enquiry-form');
        const feedback = document.getElementById('form-feedback');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // In a real app we'd POST the data here.
                const btn = form.querySelector('button[type="submit"]');
                const ogText = btn.textContent;
                btn.textContent = 'Sending...';
                btn.disabled = true;

                setTimeout(() => {
                    form.reset();
                    btn.textContent = ogText;
                    btn.disabled = false;
                    feedback.textContent = 'Thank you! Your quote request has been received. Our luxury travel advisor will contact you shortly.';
                    feedback.style.display = 'block';

                    setTimeout(() => {
                        feedback.style.display = 'none';
                    }, 5000);
                }, 1500);
            });
        }
    }
};

export default EnquiryForm;
