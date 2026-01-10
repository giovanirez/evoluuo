// Navegação Mobile
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
    
    // Animação do menu hambúrguer
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('show')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Fechar menu ao clicar em um link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth Scroll para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animação ao Scroll - Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar elementos para animação
const animateOnScroll = document.querySelectorAll('.historia__text, .feature__card, .contato__form-wrapper, .contato__map');
animateOnScroll.forEach(element => {
    observer.observe(element);
});

// Header ao Scroll
let lastScrollTop = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});

// Formulário de Contato - Validação e Feedback
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    };
    
    // Validação básica
    if (!formData.name || !formData.email || !formData.message) {
        showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showNotification('Por favor, insira um e-mail válido.', 'error');
        return;
    }
    
    // Simulação de envio (em produção, aqui seria feita a chamada à API)
    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    
    // Limpar formulário
    contactForm.reset();
    
    // Adicionar animação de sucesso ao botão
    const submitBtn = contactForm.querySelector('.btn-primary');
    submitBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        submitBtn.style.transform = 'scale(1)';
    }, 200);
});

// Função para mostrar notificações
function showNotification(message, type) {
    // Remover notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#00aaff' : '#ff4444'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.4s ease-out;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 5000);
}

// Adicionar estilos de animação para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efeitos de hover nos inputs do formulário
const formInputs = document.querySelectorAll('.form__input, .form__textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateX(5px)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateX(0)';
    });
});

// Parallax suave nas seções
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero__circle, .hero__circle-small');
    
    parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        element.style.transform = `translate(-50%, -50%) translateY(${scrolled * speed}px)`;
    });
});

// Loading inicial
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Adicionar classe active nos links de navegação baseado na seção visível
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Efeito de digitação no título (Corrigido para aceitar HTML)
const heroTitle = document.querySelector('.hero__title');

if (heroTitle) {
    // Limpar o conteúdo inicial
    heroTitle.innerHTML = '';
    heroTitle.style.opacity = '1';
    
    // Definir as duas partes do texto
    const textoParte1 = "Evoluindo o Mundo através da ";
    const textoDestaque = "Biotecnologia"; // Parte que fica azul
    
    let i = 0;
    let j = 0;
    const typeSpeed = 40; // Velocidade da digitação (ms)

    function typeWriter() {
        // Fase 1: Digitar o texto normal
        if (i < textoParte1.length) {
            heroTitle.innerHTML += textoParte1.charAt(i);
            i++;
            setTimeout(typeWriter, typeSpeed);
        } 
        // Fase 2: Digitar a parte colorida (Biotecnologia)
        else if (j < textoDestaque.length) {
            // Se for o começo da parte colorida, cria a tag <span> primeiro
            if (j === 0) {
                const span = document.createElement('span');
                span.className = 'highlight';
                heroTitle.appendChild(span);
            }
            
            // Busca o span criado e adiciona a letra dentro dele
            const spanElement = heroTitle.querySelector('.highlight');
            spanElement.textContent += textoDestaque.charAt(j);
            j++;
            setTimeout(typeWriter, typeSpeed);
        }
    }
    
    // Iniciar animação de digitação após um pequeno delay
    setTimeout(typeWriter, 500);
}

// Contador animado para estatísticas (caso queira adicionar no futuro)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Prevenir comportamento padrão em links sem href válido
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
            e.preventDefault();
        }
    });
});

// Melhorar performance removendo animações em dispositivos com preferência de movimento reduzido
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(element => {
        element.style.animation = 'none';
        element.style.transition = 'none';
    });
}

console.log('🚀 Evoluuo - Landing Page carregada com sucesso!');

// Funcionalidade "Ler Mais" na História
const btnLerMais = document.getElementById('btn-ler-mais');
const textoHistoria = document.getElementById('historia-texto');

if (btnLerMais && textoHistoria) {
    btnLerMais.addEventListener('click', () => {
        // Alterna entre as classes collapsed e expanded
        const estaFechado = textoHistoria.classList.contains('collapsed');
        
        if (estaFechado) {
            // Abrir
            textoHistoria.classList.remove('collapsed');
            textoHistoria.classList.add('expanded');
            btnLerMais.innerHTML = 'Ler menos <i class="fa-solid fa-chevron-up"></i>';
        } else {
            // Fechar
            textoHistoria.classList.remove('expanded');
            textoHistoria.classList.add('collapsed');
            btnLerMais.innerHTML = 'Ler história completa <i class="fa-solid fa-chevron-down"></i>';
            
            // Opcional: Rolar suavemente de volta para o topo do texto ao fechar
            // document.getElementById('historia').scrollIntoView({ behavior: 'smooth' });
        }
    });
}