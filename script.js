/* ============================================
   BOBBY GODS - LIVRO DE COLORIR
   JavaScript - Animações e Interatividade
   ============================================ */

// Aguardar carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initParticles();
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initWikiHowSteps();
    initFAQ();
    initCustomCursor();
    initPreviewSlider();
    initMythologyCards();
    initPurchaseEffects();
    initSmoothScroll();
});

/* ============================================
   LOADING SCREEN
   ============================================ */

function initLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = '<div class="loading-mandala"></div>';
    document.body.prepend(loadingScreen);

    window.addEventListener('load', function() {
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
            setTimeout(function() {
                loadingScreen.remove();
            }, 800);
        }, 1000);
    });
}

/* ============================================
   PARTÍCULAS FLUTUANTES
   ============================================ */

function initParticles() {
    const container = document.createElement('div');
    container.className = 'light-particles';
    document.body.appendChild(container);

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        createParticle(container, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Posição aleatória
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.animationDuration = (8 + Math.random() * 7) + 's';

    // Tamanho variável
    const size = 2 + Math.random() * 4;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';

    container.appendChild(particle);
}

/* ============================================
   HEADER SCROLL
   ============================================ */

function initHeader() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/* ============================================
   MOBILE MENU
   ============================================ */

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            // Animar linhas do hamburger
            const spans = menuToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                span.classList.toggle('active');
            });
        });

        // Fechar menu ao clicar em link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }
}

/* ============================================
   ANIMAÇÕES DE SCROLL
   ============================================ */

function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll, .about-card, .myth-card, .testimonial-card, .spec-item, .faq-item, .bonus-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Delay escalonado baseado na posição
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

/* ============================================
   WIKIHOW STEPS - ANIMAÇÃO
   ============================================ */

function initWikiHowSteps() {
    const steps = document.querySelectorAll('.wikihow-step');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animar o ícone
                const icon = entry.target.querySelector('.step-icon');
                if (icon) {
                    icon.style.animation = 'iconFloat 3s ease-in-out infinite';
                }
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });

    steps.forEach(step => observer.observe(step));
}

/* ============================================
   FAQ ACCORDION
   ============================================ */

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');

            // Fechar todos os outros
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });

            // Toggle do atual
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* ============================================
   CURSOR PERSONALIZADO
   ============================================ */

function initCustomCursor() {
    // Apenas para desktop
    if (window.innerWidth < 992) return;

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth follow
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect em elementos clicáveis
    const hoverElements = document.querySelectorAll('a, button, .myth-card, .preview-page, .faq-question');

    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.classList.add('hover');
        });

        element.addEventListener('mouseleave', function() {
            cursor.classList.remove('hover');
        });
    });
}

/* ============================================
   PREVIEW SLIDER - DUPLICAR PARA LOOP INFINITO
   ============================================ */

function initPreviewSlider() {
    const track = document.querySelector('.preview-track');

    if (track) {
        // Duplicar itens para loop infinito
        const items = track.querySelectorAll('.preview-page');
        items.forEach(item => {
            const clone = item.cloneNode(true);
            track.appendChild(clone);
        });

        // Pausar ao hover
        track.addEventListener('mouseenter', function() {
            track.style.animationPlayState = 'paused';
        });

        track.addEventListener('mouseleave', function() {
            track.style.animationPlayState = 'running';
        });
    }
}

/* ============================================
   MYTHOLOGY CARDS - EFEITO 3D
   ============================================ */

function initMythologyCards() {
    const cards = document.querySelectorAll('.myth-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/* ============================================
   EFEITOS DA SEÇÃO DE COMPRA
   ============================================ */

function initPurchaseEffects() {
    const purchaseCard = document.querySelector('.purchase-card');

    if (purchaseCard) {
        // Efeito de brilho seguindo o mouse
        purchaseCard.addEventListener('mousemove', function(e) {
            const rect = purchaseCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            purchaseCard.style.setProperty('--mouse-x', x + 'px');
            purchaseCard.style.setProperty('--mouse-y', y + 'px');
        });
    }

    // Contador de vendas simulado
    initSalesCounter();
}

function initSalesCounter() {
    const badge = document.querySelector('.purchase-badge');

    if (badge && badge.textContent.includes('Oferta')) {
        let sales = 47;
        const maxSales = 100;

        setInterval(function() {
            if (sales < maxSales && Math.random() > 0.7) {
                sales++;
                showSaleNotification(sales);
            }
        }, 30000);
    }
}

function showSaleNotification(count) {
    const names = ['Maria S.', 'João P.', 'Ana L.', 'Carlos M.', 'Patricia R.', 'Roberto F.'];
    const cities = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Porto Alegre'];

    const name = names[Math.floor(Math.random() * names.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];

    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: rgba(45, 27, 78, 0.95);
        border: 1px solid #d4af37;
        border-radius: 15px;
        padding: 20px 25px;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 9999;
        animation: slideInLeft 0.5s ease forwards;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    `;

    notification.innerHTML = `
        <span style="font-size: 2rem;">🎨</span>
        <div>
            <strong style="color: #fef9e7; display: block; margin-bottom: 3px;">${name}</strong>
            <span style="color: rgba(254, 249, 231, 0.7); font-size: 0.9rem;">de ${city} acabou de comprar!</span>
        </div>
    `;

    document.body.appendChild(notification);

    // Adicionar estilo de animação
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInLeft {
                from {
                    opacity: 0;
                    transform: translateX(-100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            @keyframes slideOutLeft {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(-100px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(function() {
        notification.style.animation = 'slideOutLeft 0.5s ease forwards';
        setTimeout(function() {
            notification.remove();
        }, 500);
    }, 5000);
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   EFEITOS CINEMATOGRÁFICOS EXTRAS
   ============================================ */

// Parallax suave no hero
function initParallax() {
    const heroGlow = document.querySelector('.hero-glow');
    const bookWrapper = document.querySelector('.book-wrapper');

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;

        if (heroGlow) {
            heroGlow.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.3}px))`;
        }

        if (bookWrapper && scrolled < 800) {
            bookWrapper.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
}

// Inicializar parallax
document.addEventListener('DOMContentLoaded', initParallax);

/* ============================================
   EFEITO DE DIGITAÇÃO NO TÍTULO
   ============================================ */

function initTypeWriter() {
    const title = document.querySelector('.hero-title .highlight');

    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '3px solid #d4af37';

        let i = 0;
        const typeSpeed = 100;

        function type() {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(type, typeSpeed);
            } else {
                // Remover cursor após digitar
                setTimeout(function() {
                    title.style.borderRight = 'none';
                }, 1000);
            }
        }

        // Iniciar após loading screen
        setTimeout(type, 2000);
    }
}

// Opcional: descomentar para ativar efeito de digitação
// document.addEventListener('DOMContentLoaded', initTypeWriter);

/* ============================================
   CONTADOR REGRESSIVO (URGÊNCIA)
   ============================================ */

function initCountdown() {
    const countdownElement = document.querySelector('.countdown-timer');

    if (!countdownElement) return;

    // Definir tempo final (24 horas a partir de agora, salvo no localStorage)
    let endTime = localStorage.getItem('coloringBookOffer');

    if (!endTime) {
        endTime = Date.now() + (24 * 60 * 60 * 1000);
        localStorage.setItem('coloringBookOffer', endTime);
    }

    function updateCountdown() {
        const now = Date.now();
        const distance = endTime - now;

        if (distance < 0) {
            countdownElement.innerHTML = '<span class="expired">Oferta Encerrada</span>';
            return;
        }

        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `
            <div class="countdown-unit">
                <span class="countdown-number">${hours.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Horas</span>
            </div>
            <span class="countdown-separator">:</span>
            <div class="countdown-unit">
                <span class="countdown-number">${minutes.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Min</span>
            </div>
            <span class="countdown-separator">:</span>
            <div class="countdown-unit">
                <span class="countdown-number">${seconds.toString().padStart(2, '0')}</span>
                <span class="countdown-label">Seg</span>
            </div>
        `;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* ============================================
   PRELOAD DE IMAGENS
   ============================================ */

function preloadImages() {
    const imageUrls = [
        // Adicione URLs de imagens importantes aqui
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Preload quando a página estiver ociosa
if ('requestIdleCallback' in window) {
    requestIdleCallback(preloadImages);
} else {
    setTimeout(preloadImages, 2000);
}

/* ============================================
   ANALYTICS E EVENTOS
   ============================================ */

function trackEvent(category, action, label) {
    // Integrar com Google Analytics ou similar
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }

    console.log('Event:', category, action, label);
}

// Track clicks em CTAs
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
        trackEvent('CTA', 'click', this.textContent.trim());
    });
});

// Track scroll depth
let maxScroll = 0;
window.addEventListener('scroll', function() {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);

    if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;

        // Track em marcos específicos
        if (scrollPercent === 25 || scrollPercent === 50 || scrollPercent === 75 || scrollPercent === 100) {
            trackEvent('Scroll', 'depth', scrollPercent + '%');
        }
    }
});

/* ============================================
   ACESSIBILIDADE
   ============================================ */

// Detectar preferência por movimento reduzido
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');

    // Desativar animações pesadas
    document.querySelectorAll('.floating-mandala, .particle').forEach(el => {
        el.style.animation = 'none';
    });
}

// Navegação por teclado
document.addEventListener('keydown', function(e) {
    // ESC fecha menu mobile
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
});

console.log('🎨 Bobby Gods - Livro de Colorir Divino carregado com sucesso!');
