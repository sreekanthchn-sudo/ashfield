const PrivacyPage = {
    render: async () => `
        <div class="page-header" style="background: var(--color-primary); color: var(--color-white); padding: 120px 0 60px 0; text-align: center;">
            <div class="container fade-in">
                <h1 style="font-size: 3rem; margin-bottom: 15px;">Privacy Policy</h1>
            </div>
        </div>

        <section class="section">
            <div class="container fade-in" style="max-width: 800px; line-height: 1.8; color: var(--color-text-main);">
                <p>Last updated: October 2023</p>
                <br>
                <h2 style="font-size: 1.5rem; margin-bottom: 15px; color: var(--color-primary);">1. Introduction</h2>
                <p style="margin-bottom: 20px;">Welcome to Ashfield Travel. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.</p>

                <h2 style="font-size: 1.5rem; margin-bottom: 15px; color: var(--color-primary);">2. The Data We Collect About You</h2>
                <p style="margin-bottom: 10px;">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
                <ul style="list-style-type: disc; margin-left: 20px; margin-bottom: 20px;">
                    <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                    <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                    <li><strong>Travel Data:</strong> includes passport details, dietary requirements, and specific travel preferences required to execute your booking.</li>
                </ul>

                <h2 style="font-size: 1.5rem; margin-bottom: 15px; color: var(--color-primary);">3. How We Use Your Data</h2>
                <p style="margin-bottom: 20px;">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to perform the contract we are about to enter into or have entered into with you (e.g., booking your holiday).</p>

                <h2 style="font-size: 1.5rem; margin-bottom: 15px; color: var(--color-primary);">4. Data Security</h2>
                <p style="margin-bottom: 20px;">We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed.</p>

                <p>If you have any questions about this privacy policy, please contact us at <a href="mailto:privacy@ashfieldtravel.co.uk" style="color: var(--color-accent);">privacy@ashfieldtravel.co.uk</a>.</p>
            </div>
        </section>
    `,
    afterRender: () => { }
};

export default PrivacyPage;
