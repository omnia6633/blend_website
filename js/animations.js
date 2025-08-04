document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Content Fade-in / Slide-in Effect
    const mainContent = document.querySelector('main');
    if (mainContent) {
        mainContent.style.opacity = '0'; // Start hidden
        mainContent.style.transform = 'translateY(20px)'; // Start slightly below
        setTimeout(() => {
            mainContent.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }, 500); // Delay after preloader disappears
    }

    // 2. Dynamic Background Color Change (for the body)
    const body = document.body;
    const colors = [
        '#000000', // Pure black
        '#050505', // Slightly off-black
        '#0A0A0A',
        '#0F0F0F',
        '#141414'  // Dark gray
    ];
    let currentColorIndex = 0;

    function changeBodyBackground() {
        body.style.transition = 'background-color 5s ease-in-out'; // Smooth transition for 5 seconds
        currentColorIndex = (currentColorIndex + 1) % colors.length;
        body.style.backgroundColor = colors[currentColorIndex];
    }

    // Change background immediately on load, then every 5 seconds
    changeBodyBackground(); // Set initial background
    setInterval(changeBodyBackground, 5000); // Change every 5 seconds
});