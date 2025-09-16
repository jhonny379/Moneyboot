class RocketLauncher {
    constructor() {
        this.isLaunching = false;
        this.isConnected = false;
        this.initializeElements();
        this.bindEvents();
        this.createParticles();
        this.startConnectionSequence();
    }

    initializeElements() {
        this.startButton = document.getElementById('startButton');
        this.rocket = document.getElementById('rocket');
        this.rocketFire = document.getElementById('rocketFire');
        this.status = document.getElementById('status');
        this.connection = document.getElementById('connection');
        this.particlesContainer = document.getElementById('particles');
    }

    bindEvents() {
        this.startButton.addEventListener('click', () => this.handleLaunch());
        
        // Adicionar efeitos sonoros simulados
        this.startButton.addEventListener('mouseenter', () => {
            if (!this.isLaunching) {
                this.startButton.style.transform = 'translateY(-3px) scale(1.02)';
            }
        });
        
        this.startButton.addEventListener('mouseleave', () => {
            if (!this.isLaunching) {
                this.startButton.style.transform = 'translateY(0) scale(1)';
            }
        });
    }

    createParticles() {
        // Criar partículas de fundo para efeito espacial
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createParticle();
            }, i * 100);
        }
        
        // Continuar criando partículas
        setInterval(() => {
            this.createParticle();
        }, 3000);
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        // Diferentes tamanhos de partículas
        const size = Math.random() * 3 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Diferentes opacidades
        particle.style.opacity = Math.random() * 0.8 + 0.2;
        
        this.particlesContainer.appendChild(particle);
        
        // Remover partícula após animação
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }

    startConnectionSequence() {
        // Simular processo de conexão
        this.updateStatus('Inicializando...');
        this.createStars();
        
        setTimeout(() => {
            this.updateStatus('Verificando sistemas...');
        }, 1000);
        
        setTimeout(() => {
            this.updateStatus('Estabelecendo conexão...');
        }, 2500);
        
        setTimeout(() => {
            this.isConnected = true;
            this.updateStatus('Sistema conectado - Pronto para lançamento');
            this.updateConnection('Conectado');
            this.connection.classList.add('connected');
            this.startButton.disabled = false;
            this.showReadyEffect();
        }, 4000);
    }

    createStars() {
        const starsContainer = document.getElementById('starsBackground');
        for (let i = 0; i < 100; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            // Diferentes tamanhos de estrelas
            const size = Math.random() * 3 + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            
            starsContainer.appendChild(star);
        }
    }

    showReadyEffect() {
        // Efeito visual quando o sistema está pronto
        this.startButton.style.animation = 'pulse 2s infinite';
        
        // Criar algumas partículas especiais
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                this.createSpecialParticle();
            }, i * 200);
        }
    }

    createSpecialParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = '#4ecdc4';
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = '0 0 10px #4ecdc4';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = '100%';
        particle.style.opacity = '1';
        particle.style.animation = 'float 4s ease-out forwards';
        
        this.particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 4000);
    }

    async handleLaunch() {
        if (this.isLaunching || !this.isConnected) return;
        
        this.isLaunching = true;
        this.startButton.classList.add('launching');
        this.startButton.disabled = true;
        
        // Sequência de lançamento
        await this.launchSequence();
    }

    async launchSequence() {
        // Contagem regressiva
        await this.countdown();
        
        // Ignição
        this.updateStatus('Ignição!');
        this.rocketFire.style.opacity = '1';
        this.createLaunchEffects();
        
        // Lançamento
        setTimeout(() => {
            this.rocket.classList.add('launching');
            this.updateStatus('Lançamento em progresso...');
        }, 500);
        
        // Sucesso
        setTimeout(() => {
            this.updateStatus('Lançamento bem-sucedido!');
            this.createSuccessEffects();
            
            // Iniciar animação de flutuação no espaço
            setTimeout(() => {
                this.rocket.classList.remove('launching');
                this.rocket.classList.add('floating');
            }, 1000);
        }, 2000);
        
        // Foguete permanece no espaço até clicar em Stop
        // Removido o reset automático
    }

    async countdown() {
        const countdownNumbers = ['3', '2', '1'];
        
        for (let i = 0; i < countdownNumbers.length; i++) {
            this.updateStatus(`Lançamento em ${countdownNumbers[i]}...`);
            this.createCountdownEffect(countdownNumbers[i]);
            await this.delay(1000);
        }
    }

    createCountdownEffect(number) {
        const countdownEl = document.createElement('div');
        countdownEl.textContent = number;
        countdownEl.style.position = 'absolute';
        countdownEl.style.top = '50%';
        countdownEl.style.left = '50%';
        countdownEl.style.transform = 'translate(-50%, -50%)';
        countdownEl.style.fontSize = '4rem';
        countdownEl.style.fontWeight = 'bold';
        countdownEl.style.color = '#ff6b6b';
        countdownEl.style.textShadow = '0 0 20px #ff6b6b';
        countdownEl.style.zIndex = '100';
        countdownEl.style.animation = 'countdownPulse 1s ease-out';
        
        document.body.appendChild(countdownEl);
        
        setTimeout(() => {
            if (countdownEl.parentNode) {
                countdownEl.parentNode.removeChild(countdownEl);
            }
        }, 1000);
        
        // Adicionar CSS da animação dinamicamente
        if (!document.getElementById('countdown-style')) {
            const style = document.createElement('style');
            style.id = 'countdown-style';
            style.textContent = `
                @keyframes countdownPulse {
                    0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
                    50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
                    100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createLaunchEffects() {
        // Criar efeitos de partículas de lançamento
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createLaunchParticle();
            }, i * 30);
        }
        
        // Criar fumaça de lançamento
        this.createLaunchSmoke();
        
        // Efeito de shake na tela mais intenso
        document.body.style.animation = 'shake 1s ease-in-out';
        
        // Adicionar CSS do shake
        if (!document.getElementById('shake-style')) {
            const style = document.createElement('style');
            style.id = 'shake-style';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0) translateY(0); }
                    10% { transform: translateX(-3px) translateY(-2px); }
                    20% { transform: translateX(3px) translateY(2px); }
                    30% { transform: translateX(-2px) translateY(-3px); }
                    40% { transform: translateX(2px) translateY(3px); }
                    50% { transform: translateX(-3px) translateY(-1px); }
                    60% { transform: translateX(3px) translateY(1px); }
                    70% { transform: translateX(-1px) translateY(-2px); }
                    80% { transform: translateX(1px) translateY(2px); }
                    90% { transform: translateX(-2px) translateY(-1px); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1000);
    }

    createLaunchSmoke() {
        const smokeContainer = document.getElementById('launchSmoke');
        smokeContainer.style.opacity = '1';
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const smoke = document.createElement('div');
                smoke.className = 'smoke-particle';
                smoke.style.width = Math.random() * 20 + 10 + 'px';
                smoke.style.height = smoke.style.width;
                smoke.style.left = Math.random() * 80 + 10 + '%';
                smoke.style.bottom = '0px';
                smoke.style.animationDelay = Math.random() * 0.5 + 's';
                smoke.style.animationDuration = Math.random() * 2 + 2 + 's';
                
                smokeContainer.appendChild(smoke);
                
                setTimeout(() => {
                    if (smoke.parentNode) {
                        smoke.parentNode.removeChild(smoke);
                    }
                }, 4000);
            }, i * 100);
        }
        
        // Esconder fumaça após 5 segundos
        setTimeout(() => {
            smokeContainer.style.opacity = '0';
        }, 5000);
    }

    createLaunchParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 8 + 4 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `hsl(${Math.random() * 60 + 15}, 100%, 60%)`; // Cores quentes
        particle.style.borderRadius = '50%';
        particle.style.left = '50%';
        particle.style.bottom = '20%';
        particle.style.opacity = '1';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        const angle = (Math.random() - 0.5) * Math.PI;
        const velocity = Math.random() * 200 + 100;
        const gravity = 0.5;
        
        let x = 0;
        let y = 0;
        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        
        this.particlesContainer.appendChild(particle);
        
        const animate = () => {
            x += vx * 0.016;
            y += vy * 0.016;
            vy += gravity;
            
            particle.style.transform = `translate(${x}px, ${-y}px)`;
            particle.style.opacity = Math.max(0, parseFloat(particle.style.opacity) - 0.02);
            
            if (parseFloat(particle.style.opacity) > 0 && y > -200) {
                requestAnimationFrame(animate);
            } else {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }

    createSuccessEffects() {
        // Criar efeitos de sucesso
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createSuccessParticle();
            }, i * 100);
        }
    }

    createSuccessParticle() {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = '#4ecdc4';
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = '0 0 15px #4ecdc4';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = '1';
        particle.style.animation = 'sparkle 2s ease-out forwards';
        
        this.particlesContainer.appendChild(particle);
        
        // Adicionar CSS do sparkle
        if (!document.getElementById('sparkle-style')) {
            const style = document.createElement('style');
            style.id = 'sparkle-style';
            style.textContent = `
                @keyframes sparkle {
                    0% { transform: scale(0) rotate(0deg); opacity: 1; }
                    50% { transform: scale(1) rotate(180deg); opacity: 1; }
                    100% { transform: scale(0) rotate(360deg); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }

    stopLaunch() {
        if (this.isLaunching) {
            this.isLaunching = false;
            this.rocket.classList.remove('launching');
            this.startButton.classList.remove('launching');
            this.startButton.disabled = false;
            this.rocketFire.style.opacity = '0';
            this.updateStatus('Lançamento interrompido - Foguete retornando à base');
            this.startButton.style.animation = 'pulse 2s infinite';
            
            // Reset do foguete para a base
            this.resetLaunch();
        }
    }

    resetLaunch() {
        this.isLaunching = false;
        this.startButton.classList.remove('launching');
        this.startButton.disabled = false;
        this.rocketFire.style.opacity = '0';
        
        // Reset imediato da animação e posição do foguete
        this.rocket.classList.remove('launching', 'floating');
        this.rocket.style.transform = '';
        this.rocket.style.opacity = '1';
        this.rocket.style.animation = '';
        
        // Forçar reflow para garantir que o reset seja aplicado
        this.rocket.offsetHeight;
        
        // Manter status conectado
        this.updateStatus('Sistema conectado - Pronto para novo lançamento');
        this.updateConnection('Conectado');
        this.connection.classList.add('connected');
        this.startButton.style.animation = 'pulse 2s infinite';
    }

    updateStatus(message) {
        this.status.textContent = message;
        this.status.style.animation = 'fadeIn 0.3s ease';
        
        // Adicionar CSS do fadeIn
        if (!document.getElementById('fadein-style')) {
            const style = document.createElement('style');
            style.id = 'fadein-style';
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    updateConnection(message) {
        this.connection.textContent = message;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new RocketLauncher();
});

// Adicionar efeitos de teclado
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        document.getElementById('startButton').click();
    }
});

// Efeitos de resize responsivo
window.addEventListener('resize', () => {
    // Recriar partículas se necessário
    const particles = document.querySelectorAll('.particle');
    if (particles.length < 10) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                if (window.rocketLauncher) {
                    window.rocketLauncher.createParticle();
                }
            }, i * 200);
        }
    }
});

// Salvar instância globalmente para debug
window.addEventListener('load', () => {
    if (!window.rocketLauncher) {
        window.rocketLauncher = new RocketLauncher();
    }
});