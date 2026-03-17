document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const frames = document.querySelectorAll('.app-frame');
    const titleElement = document.getElementById('current-title');
    const refreshBtn = document.getElementById('refresh-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const root = document.documentElement;
    const logoIcon = document.querySelector('.logo-icon');

    const appConfig = {
        cyber: {
            title: 'CyberTools Suite',
            color: '#00ff88',
            shadow: 'rgba(0, 255, 136, 0.4)'
        },
        chat: {
            title: 'GTEC Assistant',
            color: '#00b8ff',
            shadow: 'rgba(0, 184, 255, 0.4)'
        },
        games: {
            title: 'Mini Games Hub',
            color: '#ff3366',
            shadow: 'rgba(255, 51, 102, 0.4)'
        }
    };

    let currentApp = 'cyber';

    function switchApp(targetId) {
        if (currentApp === targetId) return;
        currentApp = targetId;
        
        // Update Buttons
        navButtons.forEach(btn => {
            if (btn.dataset.target === targetId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update Frames
        frames.forEach(frame => {
            if (frame.id === targetId) {
                frame.classList.add('active');
            } else {
                frame.classList.remove('active');
            }
        });

        // Update UI Meta styling
        const config = appConfig[targetId];
        titleElement.textContent = config.title;
        root.style.setProperty('--accent-current', config.color);
        logoIcon.style.filter = `drop-shadow(0 0 8px ${config.shadow})`;
    }

    // Attach Click Event listeners to nav buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            switchApp(btn.dataset.target);
        });
    });

    // Refresh current iframe
    refreshBtn.addEventListener('click', () => {
        const activeFrame = document.querySelector('.app-frame.active');
        if (activeFrame) {
            // Adding loading effect temporarily
            const loader = document.getElementById('loading');
            loader.classList.add('active');
            
            activeFrame.src = activeFrame.src;
            
            // Remove loader after a slight delay
            setTimeout(() => {
                loader.classList.remove('active');
            }, 800);
        }
    });

    // Fullscreen Toggle
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch((err) => {
                console.log(`Error attempting to enable full-screen mode: ${err.message}`);
            });
            fullscreenBtn.innerHTML = '<i class="fa-solid fa-compress"></i>';
        } else {
            document.exitFullscreen();
            fullscreenBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
        }
    });

    // Listen for fullscreen changes to update icon
    document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement) {
            fullscreenBtn.innerHTML = '<i class="fa-solid fa-expand"></i>';
        } else {
            fullscreenBtn.innerHTML = '<i class="fa-solid fa-compress"></i>';
        }
    });
});
