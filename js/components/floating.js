const FloatingActions = {
    render: () => `
        <div class="floating-actions-container" style="
            position: fixed;
            bottom: 30px;
            right: 30px;
            display: flex;
            flex-direction: column;
            gap: 15px;
            z-index: 999;
        ">
            <!-- Click to Call -->
            <a href="tel:+442012345678" class="floating-btn phone-btn" aria-label="Call Us" style="
                width: 60px;
                height: 60px;
                background-color: var(--color-primary);
                color: var(--color-white);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: transform var(--transition-normal);
                font-size: 1.5rem;
                text-decoration: none;
            ">
                📞
            </a>

            <!-- WhatsApp -->
            <a href="https://wa.me/442012345678?text=Hello%20Ashfield%20Travel,%20I'm%20interested%20in%20a%20holiday%20package." target="_blank" rel="noopener noreferrer" class="floating-btn wa-btn" aria-label="WhatsApp Us" style="
                width: 60px;
                height: 60px;
                background-color: #25D366; /* WhatsApp Green */
                color: white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                transition: transform var(--transition-normal);
                font-size: 1.8rem;
                text-decoration: none;
            ">
                💬
            </a>
        </div>
        <style>
            .floating-btn:hover {
                transform: scale(1.1);
            }
        </style>
    `,
    afterRender: () => { }
};

export default FloatingActions;
