// Configurações do Typewriter
const textToType = "Conheça a Relíquia de Minas Gerais";
const typewriterElement = document.getElementById('typewriter');
let charIndex = 0;

function typeWriter() {
    if (charIndex < textToType.length) {
        typewriterElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 100);
    }
}

// Interações ao carregar o DOM
document.addEventListener('DOMContentLoaded', () => {
    typeWriter();

    const cards = document.querySelectorAll('.card');

    // Efeito de lanterna neon nos cards
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 212, 255, 0.15) 0%, var(--card-bg) 80%)`;
            card.style.borderColor = "var(--neon-blue)";
        });

        card.addEventListener('mouseleave', () => {
            card.style.background = `var(--card-bg)`;
            card.style.borderColor = "#30363d";
        });
    });
});