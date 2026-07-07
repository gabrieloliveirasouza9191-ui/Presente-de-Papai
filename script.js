document.addEventListener("DOMContentLoaded", () => {
    // Criação Dinâmica do Fundo Estrelado
    const starsContainer = document.getElementById("stars-container");
    const numStars = 65;
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement("div");
        star.classList.add("star");
        const size = Math.random() * 3;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        starsContainer.appendChild(star);
    }

    // Elementos da Interface
    const bgMusic = document.getElementById("bg-music");
    const musicToggle = document.getElementById("music-toggle");
    const musicIcon = document.getElementById("music-icon");
    const giftBox = document.getElementById("gift-box");
    const openGiftBtn = document.getElementById("open-gift-btn");
    const giftScreen = document.getElementById("gift-screen");
    const mainScreen = document.getElementById("main-screen");
    const letterScreen = document.getElementById("letter-screen");
    const readLetterBtn = document.getElementById("read-letter-btn");
    const typewriterText = document.getElementById("typewriter-text");
    const finalMessage = document.getElementById("final-message");
    const textContainer = document.querySelector(".text-container");

    // Lógica do Botão do Reprodutor de Música
    musicToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicIcon.textContent = "🎵";
        } else {
            bgMusic.pause();
            musicIcon.textContent = "🔇";
        }
    });

    // Função Utilitária para Transição de Ecrãs
    function transitionScreen(fromScreen, toScreen) {
        fromScreen.classList.add("opacity-0");
        setTimeout(() => {
            fromScreen.classList.add("hidden");
            toScreen.classList.remove("hidden");
            setTimeout(() => {
                toScreen.classList.remove("opacity-0");
            }, 50);
        }, 1000);
    }

    // Ação: Abrir o Presente Inicial
    function handleOpenGift() {
        giftBox.classList.add("explode");
        
        // Tenta iniciar a música automaticamente (Tratamento para regras dos navegadores)
        bgMusic.play().then(() => {
            musicToggle.classList.remove("hidden");
        }).catch(() => {
            musicToggle.classList.remove("hidden");
        });

        createExplosionParticles();

        setTimeout(() => {
            transitionScreen(giftScreen, mainScreen);
        }, 800);
    }

    openGiftBtn.addEventListener("click", handleOpenGift);
    giftBox.addEventListener("click", handleOpenGift);

    // Gestão Dinâmica do Carrossel de Fotos
    let currentSlide = 0;
    const slides = document.querySelectorAll(".carousel-slide");
    let carouselInterval;
    
    function startCarousel() {
        carouselInterval = setInterval(() => {
            slides[currentSlide].classList.remove("active");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add("active");
        }, 4000);
    }

    // Texto Original da Carta
    const letterContent = `Pai,

Hoje é um dia muito especial, porque celebramos mais um ano da vida de uma das pessoas mais importantes da minha vida.

Obrigado por cada ensinamento, cada conselho, cada esforço e cada sacrifício que fez para cuidar da nossa família.

Você sempre foi meu maior exemplo de força, honestidade, humildade e couragem.

Tudo aquilo que aprendi sobre respeito, responsabilidade e caráter começou com você.

Mesmo quando as coisas eram difíceis, você nunca deixou faltar amor dentro de casa.

Sou muito grato por tudo o que fez e continua fazendo por mim.

Tenho muito orgulho de ser seu filho.

Desejo que Deus continue iluminando seus caminhos, trazendo muita saúde, paz, felicidade e muitos anos de vida.

Que cada novo dia seja repleto de bênçãos.

Nunca esqueça o quanto você é amado.

Feliz aniversário, pai.

Eu te amo muito.

❤️`;

    // Gatilho: Inicia a Homenagem Completa (Fotos + Escrita Iniciam Juntos)
    readLetterBtn.addEventListener("click", () => {
        transitionScreen(mainScreen, letterScreen);
        setTimeout(() => {
            startCarousel(); // Ativa as fotos precisamente na hora da homenagem
            startTypewriter(letterContent, 0);
        }, 1200);
    });

    // Efeito Dinâmico de Máquina de Escrever
    function startTypewriter(text, index) {
        if (index < text.length) {
            typewriterText.textContent += text.charAt(index);
            
            // Força o scroll automático no telemóvel para acompanhar o texto
            textContainer.scrollTop = textContainer.scrollHeight;
            
            let delay = 45;
            if (text.charAt(index) === '.' || text.charAt(index) === ',') delay = 350;
            if (text.charAt(index) === '\n') delay = 400;

            setTimeout(() => {
                startTypewriter(text, index + 1);
            }, delay);
        } else {
            // Eventos ao finalizar o texto (Herói, Confetes e Fogos)
            setTimeout(() => {
                finalMessage.classList.remove("hidden");
                setTimeout(() => {
                    finalMessage.classList.add("show");
                    textContainer.scrollTop = textContainer.scrollHeight;
                    startCelebrationEffects();
                }, 100);
            }, 800);
        }
    }

    // Partículas de Faísca na Explosão do Presente
    function createExplosionParticles() {
        const container = document.getElementById("particles-container");
        for (let i = 0; i < 40; i++) {
            const p = document.createElement("div");
            p.classList.add("celebration-particle");
            p.style.left = "50%";
            p.style.top = "50%";
            p.style.width = `${Math.random() * 8 + 4}px`;
            p.style.height = p.style.width;
            p.style.background = ["#f59e0b", "#3b82f6", "#ef4444", "#10b981", "#ec4899"][Math.floor(Math.random() * 5)];
            p.style.borderRadius = "50%";
            
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 150 + 50;
            p.style.transition = "all 0.8s cubic-bezier(0.1, 0.8, 0.3, 1)";
            
            container.appendChild(p);

            setTimeout(() => {
                p.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px)`;
                p.style.opacity = "0";
            }, 20);

            setTimeout(() => p.remove(), 850);
        }
    }

    // Efeitos Finais de Celebração Contínua
    function startCelebrationEffects() {
        const container = document.getElementById("fireworks-container");
        const symbols = ["🎉", "❤️", "✨", "🎇", "🎈"];

        setInterval(() => {
            const element = document.createElement("div");
            element.classList.add("celebration-particle");
            element.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            element.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
            element.style.left = `${Math.random() * 100}vw`;
            element.style.animationDuration = `${Math.random() * 3 + 3}s`;
            
            container.appendChild(element);
            setTimeout(() => element.remove(), 6000);
        }, 200);
    }
});