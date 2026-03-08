// Sistema de controle do universo romântico
// Gerencia as 3 fases da experiência interativa
class RomanticUniverse {
    constructor() {
        this.currentPhase = 1; // Fase atual: 1=Introdução, 2=Jardim, 3=Final
        this.starsTouched = 0; // Contador de estrelas interagidas
        this.requiredStars = 5; // Estrelas necessárias para avançar
        this.loveMessages = [ // Frases carinhosas que aparecem ao tocar estrelas
            "Você ilumina os dias de um jeito único.",
            "Seu sorriso muda tudo ao redor.",
            "O mundo fica melhor porque você existe.",
            "Você é forte, linda e especial.",
            "Algumas pessoas brilham. Você ilumina.",
            "Você merece todas as coisas bonitas da vida."
        ];
        this.usedMessages = []; // Controle para evitar repetição de mensagens
        this.init();
    }

    // Inicialização principal do sistema
    init() {
        this.setupElements();
        this.startPhase1();
    }

    // Configura todos os elementos DOM e contextos Canvas
    setupElements() {
        // Elementos das fases
        this.phases = {
            intro: document.getElementById('intro-phase'),
            garden: document.getElementById('garden-phase'),
            final: document.getElementById('final-phase')
        };

        // Canvas elements para animações
        this.canvases = {
            stars: document.getElementById('stars-canvas'),
            garden: document.getElementById('garden-canvas'),
            final: document.getElementById('final-canvas')
        };

        // UI elements interativos
        this.typingText = document.getElementById('typing-text');
        this.enterButton = document.getElementById('enter-universe');
        this.starCounter = document.querySelector('.counter-number');
        this.nextButton = document.getElementById('to-final');
        this.messagesContainer = document.getElementById('love-messages');

        // Setup contexts 2D para cada canvas
        this.contexts = {};
        Object.keys(this.canvases).forEach(key => {
            if (this.canvases[key]) {
                this.contexts[key] = this.canvases[key].getContext('2d');
                this.resizeCanvas(this.canvases[key]);
            }
        });

        // Configurar event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Botão de entrada
        this.enterButton.addEventListener('click', () => this.startPhase2());

        // Resize window
        window.addEventListener('resize', () => this.handleResize());

        // Interações com estrelas na fase 2
        this.canvases.garden.addEventListener('click', (e) => this.handleGardenClick(e));
        this.canvases.garden.addEventListener('touchstart', (e) => this.handleGardenTouch(e));

        // Botão para fase final (backup)
        if (this.nextButton) {
            this.nextButton.addEventListener('click', () => this.startPhase3());
        }
    }

    resizeCanvas(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    handleResize() {
        Object.values(this.canvases).forEach(canvas => {
            if (canvas) this.resizeCanvas(canvas);
        });
        
        // Reiniciar animações se necessário
        if (this.currentPhase === 1) {
            this.initStarsBackground();
        } else if (this.currentPhase === 2) {
            this.initGardenStars();
        }
    }

    // FASE 1 - INTRODUÇÃO CINEMATOGRÁFICA
    startPhase1() {
        this.currentPhase = 1;
        this.initStarsBackground();
        this.startTypingEffect();
    }

    initStarsBackground() {
        const canvas = this.canvases.stars;
        const ctx = this.contexts.stars;
        
        // Array de estrelas
        this.backgroundStars = [];
        const starCount = 150;

        for (let i = 0; i < starCount; i++) {
            this.backgroundStars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.8 + 0.2,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinklePhase: Math.random() * Math.PI * 2
            });
        }

        this.animateStars();
    }

    animateStars() {
        if (this.currentPhase !== 1) return;

        const canvas = this.canvases.stars;
        const ctx = this.contexts.stars;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Desenhar estrelas com efeito de brilho
        this.backgroundStars.forEach(star => {
            star.twinklePhase += star.twinkleSpeed;
            const twinkle = Math.sin(star.twinklePhase) * 0.5 + 0.5;
            
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkle})`;
            ctx.fill();

            // Efeito de halo
            const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 3);
            gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity * twinkle * 0.3})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(star.x - star.size * 3, star.y - star.size * 3, star.size * 6, star.size * 6);
        });

        requestAnimationFrame(() => this.animateStars());
    }

    startTypingEffect() {
        const phrases = [
            "Em um universo cheio de pessoas...",
            "Algumas são especiais...",
            "Mas uma delas...",
            "É absolutamente única.",
            "Este pequeno universo é sobre você."
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let currentPhrase = '';

        const typeNextChar = () => {
            if (phraseIndex >= phrases.length) {
                // Mostrar botão após última frase
                setTimeout(() => {
                    this.enterButton.classList.add('show');
                }, 1000);
                return;
            }

            const phrase = phrases[phraseIndex];
            
            if (charIndex < phrase.length) {
                currentPhrase += phrase[charIndex];
                this.typingText.innerHTML = currentPhrase + '<span class="typing-cursor"></span>';
                charIndex++;
                setTimeout(typeNextChar, 50 + Math.random() * 50);
            } else {
                // Pausa antes da próxima frase
                setTimeout(() => {
                    phraseIndex++;
                    charIndex = 0;
                    currentPhrase = '';
                    
                    if (phraseIndex < phrases.length) {
                        this.typingText.innerHTML = '';
                        setTimeout(typeNextChar, 500);
                    } else {
                        // Última frase - mostrar botão
                        setTimeout(() => {
                            this.enterButton.classList.add('show');
                        }, 1000);
                    }
                }, 2000);
            }
        };

        typeNextChar();
    }

    // FASE 2 - JARDIM DE ESTRELAS INTERATIVAS
    startPhase2() {
        this.currentPhase = 2;
        this.switchPhase('intro', 'garden');
        this.initGardenStars();
        this.starsTouched = 0;
        this.updateStarCounter();
    }

    initGardenStars() {
        const canvas = this.canvases.garden;
        const ctx = this.contexts.garden;

        // Criar estrelas interativas
        this.gardenStars = [];
        const starCount = 25;

        for (let i = 0; i < starCount; i++) {
            this.gardenStars.push({
                id: i,
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 15 + 10,
                baseSize: Math.random() * 15 + 10,
                color: this.getStarColor(),
                touched: false,
                pulsePhase: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.02 + 0.01,
                particles: []
            });
        }

        this.animateGarden();
    }

    getStarColor() {
        const colors = [
            '#FFD700', '#FF69B4', '#87CEEB', '#DDA0DD', 
            '#F0E68C', '#FF6347', '#40E0D0', '#FFB6C1'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    animateGarden() {
        if (this.currentPhase !== 2) return;

        const canvas = this.canvases.garden;
        const ctx = this.contexts.garden;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Desenhar estrelas
        this.gardenStars.forEach(star => {
            // Animação de pulsação
            star.pulsePhase += star.pulseSpeed;
            const pulse = Math.sin(star.pulsePhase) * 0.2 + 1;
            star.size = star.baseSize * pulse;

            // Desenhar estrela principal
            this.drawStar(ctx, star.x, star.y, star.size, star.color, star.touched);

            // Desenhar partículas
            star.particles = star.particles.filter(particle => {
                particle.y -= particle.speed;
                particle.life -= 0.02;
                particle.x += particle.drift;

                if (particle.life > 0) {
                    ctx.beginPath();
                    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${particle.color}, ${particle.life})`;
                    ctx.fill();
                    return true;
                }
                return false;
            });
        });

        requestAnimationFrame(() => this.animateGarden());
    }

    drawStar(ctx, x, y, size, color, touched) {
        const spikes = 5;
        const outerRadius = size;
        const innerRadius = size * 0.5;

        ctx.save();
        ctx.beginPath();
        ctx.translate(x, y);

        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (i * Math.PI) / spikes;
            const xPos = Math.cos(angle) * radius;
            const yPos = Math.sin(angle) * radius;

            if (i === 0) {
                ctx.moveTo(xPos, yPos);
            } else {
                ctx.lineTo(xPos, yPos);
            }
        }

        ctx.closePath();

        // Gradiente para estrela
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, outerRadius);
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.5, this.adjustColor(color, 0.7));
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0.2)');

        ctx.fillStyle = gradient;
        ctx.fill();

        // Efeito de brilho se tocada
        if (touched) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = color;
            ctx.fill();
        }

        ctx.restore();
    }

    adjustColor(color, opacity) {
        const rgb = this.hexToRgb(color);
        return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${opacity})`;
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }

    handleGardenClick(event) {
        const rect = this.canvases.garden.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        this.checkStarInteraction(x, y);
    }

    handleGardenTouch(event) {
        event.preventDefault();
        const rect = this.canvases.garden.getBoundingClientRect();
        const touch = event.touches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        this.checkStarInteraction(x, y);
    }

    checkStarInteraction(x, y) {
        this.gardenStars.forEach(star => {
            if (!star.touched) {
                const distance = Math.sqrt(Math.pow(x - star.x, 2) + Math.pow(y - star.y, 2));
                
                if (distance < star.size + 20) {
                    this.touchStar(star);
                }
            }
        });
    }

    touchStar(star) {
        star.touched = true;
        this.starsTouched++;
        this.updateStarCounter();

        // Mostrar mensagem de amor
        this.showLoveMessage(star.x, star.y);

        // Criar partículas de celebração
        for (let i = 0; i < 15; i++) {
            const rgb = this.hexToRgb(star.color);
            star.particles.push({
                x: star.x,
                y: star.y,
                size: Math.random() * 4 + 2,
                speed: Math.random() * 2 + 1,
                drift: (Math.random() - 0.5) * 2,
                color: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
                life: 1
            });
        }

        // Aumentar tamanho da estrela tocada
        star.baseSize *= 1.3;

        // Verificar se pode avançar automaticamente
        if (this.starsTouched >= this.requiredStars) {
            setTimeout(() => {
                this.startPhase3();
            }, 2000);
        }
    }

    updateStarCounter() {
        this.starCounter.textContent = this.starsTouched;
        
        // Efeito de animação no contador
        this.starCounter.style.transform = 'scale(1.3)';
        setTimeout(() => {
            this.starCounter.style.transform = 'scale(1)';
        }, 200);
    }

    showLoveMessage(x, y) {
        // Selecionar mensagem aleatória não usada
        let availableMessages = this.loveMessages.filter(msg => !this.usedMessages.includes(msg));
        
        if (availableMessages.length === 0) {
            this.usedMessages = [];
            availableMessages = this.loveMessages;
        }
        
        const message = availableMessages[Math.floor(Math.random() * availableMessages.length)];
        this.usedMessages.push(message);

        // Criar elemento da mensagem
        const messageElement = document.createElement('div');
        messageElement.className = 'love-message';
        messageElement.textContent = message;
        
        // Posicionar mensagem próximo à estrela com ajuste para celular
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const messageWidth = screenWidth < 480 ? 180 : (screenWidth < 768 ? 200 : 280);
        const messageHeight = 60; // Altura estimada
        
        let messageX = x - messageWidth / 2;
        let messageY = y - messageHeight - 20;
        
        // Ajustar para não sair da tela
        messageX = Math.max(10, Math.min(messageX, screenWidth - messageWidth - 10));
        messageY = Math.max(50, Math.min(messageY, screenHeight - messageHeight - 50));
        
        messageElement.style.left = messageX + 'px';
        messageElement.style.top = messageY + 'px';
        
        this.messagesContainer.appendChild(messageElement);
        
        // Animar entrada
        setTimeout(() => {
            messageElement.classList.add('show');
        }, 100);
        
        // Remover após alguns segundos
        setTimeout(() => {
            messageElement.classList.add('hide');
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.parentNode.removeChild(messageElement);
                }
            }, 500);
        }, 3000);
    }

    // FASE 3 - MENSAGEM FINAL COM FORMAÇÃO DE CORAÇÃO
    startPhase3() {
        this.currentPhase = 3;
        this.switchPhase('garden', 'final');
        
        // Evitar múltiplas execuções
        if (this.phase3Started) {
            return;
        }
        this.phase3Started = true;
        
        // Limpar qualquer conteúdo anterior
        const messageContainer = document.getElementById('heart-formation-text');
        const heartsContainer = document.getElementById('floating-hearts');
        
        if (messageContainer) messageContainer.innerHTML = '';
        if (heartsContainer) heartsContainer.innerHTML = '';
        
        // Limpar intervalos anteriores
        if (this.heartInterval) {
            clearInterval(this.heartInterval);
        }
        
        // MOSTRAR MENSAGENS IMEDIATAMENTE (solução direta)
        setTimeout(() => {
            this.showDirectMessages();
        }, 1000);
        
        // Forçar canvas do coração
        setTimeout(() => {
            this.forceHeartCanvas();
        }, 600);
    }

    // Forçar canvas do coração de estrelas
    forceHeartCanvas() {
        const canvas = this.canvases.final;
        const ctx = this.contexts.final;
        
        if (!canvas || !ctx) {
            console.log('Canvas não disponível');
            return;
        }
        
        // Forçar resize
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Criar estrelas do coração
        this.heartStars = [];
        const starCount = 40; // Reduzido para melhor performance
        
        for (let i = 0; i < starCount; i++) {
            const t = (i / starCount) * Math.PI * 2;
            const scale = Math.min(canvas.width, canvas.height) / 35;
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            
            // Fórmula do coração
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            this.heartStars.push({
                x: centerX + x * scale,
                y: centerY + y * scale,
                size: Math.random() * 2 + 1,
                opacity: 1,
                twinkle: Math.random() * Math.PI * 2
            });
        }
        
        // Animar coração
        this.animateSimpleHeart();
    }

    // Animação simples do coração
    animateSimpleHeart() {
        if (this.currentPhase !== 3) return;
        
        const canvas = this.canvases.final;
        const ctx = this.contexts.final;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Desenhar estrelas do coração
        this.heartStars.forEach(star => {
            star.twinkle += 0.05;
            const brightness = Math.sin(star.twinkle) * 0.3 + 0.7;
            
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
            ctx.fill();
            
            // Halo
            const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 4);
            gradient.addColorStop(0, `rgba(167, 139, 250, ${brightness * 0.3})`);
            gradient.addColorStop(1, 'rgba(167, 139, 250, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(star.x - star.size * 4, star.y - star.size * 4, star.size * 8, star.size * 8);
        });
        
        requestAnimationFrame(() => this.animateSimpleHeart());
    }

    // Solução direta: mostrar mensagens sem depender de canvas
    showDirectMessages() {
        const messages = [
            "Hoje é o Dia das Mulheres.",
            "Mas você merece muito mais que um dia.",
            "Você merece um universo inteiro.",
            "Com carinho,<br>de alguém que admira muito você."
        ];

        const messageContainer = document.getElementById('heart-formation-text');
        
        if (!messageContainer) {
            console.error('Container de mensagens não encontrado!');
            return;
        }
        
        let messageIndex = 0;

        const showNextMessage = () => {
            if (messageIndex < messages.length) {
                const messageDiv = document.createElement('div');
                messageDiv.className = messageIndex === messages.length - 1 ? 'heart-message signature' : 'heart-message';
                messageDiv.innerHTML = messages[messageIndex];
                
                messageContainer.appendChild(messageDiv);
                
                // Forçar visibilidade imediata
                setTimeout(() => {
                    messageDiv.classList.add('show');
                }, 100);
                
                messageIndex++;
                
                // Próxima mensagem
                const delay = messageIndex === messages.length ? 2000 : 2500;
                setTimeout(showNextMessage, delay);
            } else {
                // Iniciar corações flutuantes
                setTimeout(() => {
                    this.startFloatingHearts();
                }, 2000);
            }
        };

        showNextMessage();
    }

    // Inicia a animação de estrelas formando um coração
    initHeartFormation() {
        console.log('Iniciando formação do coração...');
        const canvas = this.canvases.final;
        const ctx = this.contexts.final;

        // Forçar resize do canvas se necessário
        if (!canvas.width || !canvas.height) {
            this.resizeCanvas(canvas);
        }

        console.log('Canvas dimensions:', canvas.width, canvas.height);

        // Criar estrelas para formação do coração
        this.heartStars = [];
        const starCount = 50;

        // Posições iniciais aleatórias em toda a tela
        for (let i = 0; i < starCount; i++) {
            this.heartStars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                targetX: 0,
                targetY: 0,
                size: Math.random() * 3 + 2,
                color: '#ffffff',
                speed: 0.02 + Math.random() * 0.02,
                delay: Math.random() * 1000,
                startTime: Date.now() + Math.random() * 1000
            });
        }

        // Calcular posições do coração usando fórmula matemática
        this.calculateHeartPositions();
        
        // Iniciar animação do coração
        this.animateHeartFormation();
        
        // Iniciar sequência de mensagens após 2 segundos (independente do canvas)
        setTimeout(() => {
            console.log('Iniciando sequência de mensagens...');
            this.startHeartMessageSequence();
        }, 2000);
    }

    // Calcula as posições das estrelas para formar um coração matemático
    calculateHeartPositions() {
        const canvas = this.canvases.final;
        const centerX = canvas.width / 2;
        const scale = Math.min(canvas.width, canvas.height) / 35; // Reduzido ainda mais para garantir que caiba

        this.heartStars.forEach((star, index) => {
            // Fórmula matemática para coração (paramétrica)
            const t = (index / this.heartStars.length) * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            
            star.targetX = centerX + x * scale;
            star.targetY = centerY + y * scale;
        });
    }

    animateHeartFormation() {
        if (this.currentPhase !== 3) return;

        const canvas = this.canvases.final;
        const ctx = this.contexts.final;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Desenhar partículas de fundo
        this.drawBackgroundParticles(ctx, canvas);

        // Animar estrelas formando o coração
        const currentTime = Date.now();
        
        this.heartStars.forEach(star => {
            if (currentTime > star.startTime) {
                // Movimento suave para posição alvo
                star.x += (star.targetX - star.x) * star.speed;
                star.y += (star.targetY - star.y) * star.speed;

                // Desenhar estrela com brilho
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                
                // Gradiente para efeito de brilho
                const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 3);
                gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
                gradient.addColorStop(0.3, 'rgba(167, 139, 250, 0.8)');
                gradient.addColorStop(1, 'rgba(167, 139, 250, 0)');
                
                ctx.fillStyle = gradient;
                ctx.fill();
            }
        });

        requestAnimationFrame(() => this.animateHeartFormation());
    }

    drawBackgroundParticles(ctx, canvas) {
        // Partículas flutuantes de fundo
        if (!this.backgroundParticles) {
            this.backgroundParticles = [];
            for (let i = 0; i < 30; i++) {
                this.backgroundParticles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 2 + 0.5,
                    speedX: (Math.random() - 0.5) * 0.5,
                    speedY: (Math.random() - 0.5) * 0.5,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }

        this.backgroundParticles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Wrap around edges
            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(167, 139, 250, ${particle.opacity})`;
            ctx.fill();
        });
    }

    startHeartMessageSequence() {
        const messages = [
            "Hoje é o Dia das Mulheres.",
            "Mas você merece muito mais que um dia.",
            "Você merece um universo inteiro.",
            "Com carinho,<br>de alguém que admira muito você."
        ];

        const messageContainer = document.getElementById('heart-formation-text');
        
        // Limpar container antes de adicionar novas mensagens
        messageContainer.innerHTML = '';
        
        let messageIndex = 0;

        const showNextMessage = () => {
            if (messageIndex < messages.length) {
                const messageDiv = document.createElement('div');
                messageDiv.className = messageIndex === messages.length - 1 ? 'heart-message signature' : 'heart-message';
                messageDiv.innerHTML = messages[messageIndex];
                
                messageContainer.appendChild(messageDiv);
                
                // Animar entrada
                setTimeout(() => {
                    messageDiv.classList.add('show');
                }, 100);
                
                messageIndex++;
                
                // Próxima mensagem
                const delay = messageIndex === messages.length ? 2000 : 2500;
                setTimeout(showNextMessage, delay);
            } else {
                // Iniciar corações flutuantes após última mensagem
                setTimeout(() => {
                    this.startFloatingHearts();
                }, 2000);
            }
        };

        showNextMessage();
    }

    startFloatingHearts() {
        const heartsContainer = document.getElementById('floating-hearts');
        const heartEmojis = ['❤️', '💖', '💕', '💗', '💝'];
        
        // Criar múltiplos corações
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart-emoji';
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.left = Math.random() * 80 + 10 + '%';
                heart.style.animationDelay = Math.random() * 2 + 's';
                heart.style.animationDuration = (6 + Math.random() * 4) + 's';
                
                heartsContainer.appendChild(heart);
                
                // Ativar animação
                setTimeout(() => {
                    heart.classList.add('active');
                }, 100);
                
                // Remover após animação
                setTimeout(() => {
                    if (heart.parentNode) {
                        heart.parentNode.removeChild(heart);
                    }
                }, 10000);
            }, i * 800);
        }
        
        // Continuar gerando corações periodicamente
        this.heartInterval = setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart-emoji';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 80 + 10 + '%';
            heart.style.animationDuration = (6 + Math.random() * 4) + 's';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.classList.add('active');
            }, 100);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 10000);
        }, 3000);
    }

    // Sistema de transição de fases
    switchPhase(fromPhase, toPhase) {
        console.log(`Trocando de ${fromPhase} para ${toPhase}`);
        
        // Resetar flag da fase 3 ao sair dela
        if (fromPhase === 'final') {
            this.phase3Started = false;
        }
        
        this.phases[fromPhase].classList.remove('active');
        
        setTimeout(() => {
            this.phases[toPhase].classList.add('active');
            console.log(`Fase ${toPhase} ativada`);
        }, 500);
    }

    // Limpeza de recursos
    cleanup() {
        // Limpar intervalos
        if (this.heartInterval) {
            clearInterval(this.heartInterval);
        }
        
        // Limpar animações
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// Inicializar o universo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new RomanticUniverse();
});

// Prevenir comportamento padrão em dispositivos móveis
document.addEventListener('touchmove', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        e.preventDefault();
    }
}, { passive: false });
