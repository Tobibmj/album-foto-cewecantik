document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Initialize Lenis for Smooth Scrolling
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Setup Intro Animation
    const hasSeenIntro = localStorage.getItem('hasSeenLoveIntro');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    
    if (false && hasSeenIntro) { 
        introScreen.style.display = 'none';
        mainContent.classList.remove('hidden');
        gsap.to(mainContent, {opacity: 1, duration: 1});
    } else {
        mainContent.classList.remove('hidden');
        runCinematicIntro();
    }

    function runCinematicIntro() {
        const flowerContainer = document.getElementById('flower');
        const petalCount = 8;
        for (let i = 0; i < petalCount; i++) {
            let petal = document.createElement('div');
            petal.classList.add('petal');
            gsap.set(petal, { rotation: (360 / petalCount) * i, scale: 0.1 });
            flowerContainer.appendChild(petal);
        }

        const tl = gsap.timeline({
            onComplete: () => {
                localStorage.setItem('hasSeenLoveIntro', 'true');
                introScreen.style.display = 'none';
            }
        });

        tl.to('.petal', { 
            opacity: 0.8, 
            scale: 1, 
            duration: 2.5, 
            ease: "power2.inOut",
            stagger: 0.15 
        })
        .to(flowerContainer, {
            rotation: 90,
            scale: 1.2,
            duration: 3,
            ease: "sine.inOut"
        }, "-=2")
        .to('#intro-text', {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out"
        }, "-=1.5")
        .to({}, {duration: 2})
        .to('.petal', {
            scale: 3,
            opacity: 0,
            duration: 1.5,
            ease: "power3.in",
            stagger: 0.05
        })
        .to('#intro-text', {
            opacity: 0,
            scale: 1.1,
            duration: 1
        }, "-=1.5")
        .to(introScreen, {
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut"
        }, "-=0.5")
        .to(mainContent, {
            opacity: 1,
            duration: 2,
            ease: "power2.out"
        }, "-=1");

        setTimeout(createSakuraParticles, 6000);
    }

    // 3. Simple Sakura Particle Engine
    function createSakuraParticles() {
        const colors = ['#FFD1DC', '#FFC0CB', '#fff'];
        for(let i = 0; i < 30; i++) {
            setTimeout(() => {
                let sakura = document.createElement('div');
                sakura.classList.add('sakura');
                
                let size = Math.random() * 15 + 5;
                sakura.style.width = `${size}px`;
                sakura.style.height = `${size}px`;
                sakura.style.background = colors[Math.floor(Math.random() * colors.length)];
                sakura.style.left = `${Math.random() * 100}vw`;
                sakura.style.top = `-20px`;
                
                document.body.appendChild(sakura);

                gsap.to(sakura, {
                    y: window.innerHeight + 100,
                    x: `+=${Math.random() * 200 - 100}`,
                    rotation: Math.random() * 360,
                    duration: Math.random() * 5 + 5,
                    ease: "none",
                    onComplete: () => sakura.remove()
                });
            }, i * 200); 
        }
    }

    // 4. Music Player Logic (Fitur Musik)
    const musicPlayer = document.getElementById('music-player');
    const bgMusic = document.getElementById('bg-music');
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const musicText = document.getElementById('music-text');
    const musicBtn = document.getElementById('music-btn');

    let isPlaying = false;

    if (musicPlayer && bgMusic) {
        musicPlayer.addEventListener('click', () => {
            if (isPlaying) {
                bgMusic.pause();
                playIcon.classList.remove('hidden');
                pauseIcon.classList.add('hidden');
                musicBtn.classList.add('animate-pulse');
                musicText.innerText = "Ketuk untuk putar";
            } else {
                bgMusic.play();
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
                musicBtn.classList.remove('animate-pulse');
                musicText.innerText = "Sedang diputar...";
            }
            isPlaying = !isPlaying;
        });
    }
});