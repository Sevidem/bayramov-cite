document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.flip-card');

    cards.forEach(card => {
        const toggle = () => {
            const isFlipped = card.classList.toggle('flipped');
            card.setAttribute('aria-expanded', isFlipped ? 'true' : 'false');
        };

        card.addEventListener('click', toggle);

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggle();
            }
        });
    });
});