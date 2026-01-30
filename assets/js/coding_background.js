/**
 * Coding Background Animation
 * Matrix-style code rain effect for About section
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('coding-bg');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Set canvas size
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Coding characters
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*(){}[]<>/\\|';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);

    // Array to track drop position for each column
    const drops = Array(columns).fill(1);

    // Colors
    const colors = [
        'rgba(0, 163, 255, 0.8)',  // Blue
        'rgba(0, 255, 163, 0.8)',  // Cyan
        'rgba(255, 255, 255, 0.8)' // White
    ];

    function draw() {
        // Semi-transparent black to create fade effect
        ctx.fillStyle = 'rgba(15, 20, 25, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px monospace`;

        // Loop through drops
        for (let i = 0; i < drops.length; i++) {
            // Random character
            const char = chars[Math.floor(Math.random() * chars.length)];

            // Random color
            const color = colors[Math.floor(Math.random() * colors.length)];
            ctx.fillStyle = color;

            // Draw character
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            ctx.fillText(char, x, y);

            // Reset drop to top randomly
            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            // Move drop down
            drops[i]++;
        }
    }

    // Animation loop
    setInterval(draw, 50);
});
