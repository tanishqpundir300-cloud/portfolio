// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavbar();
    initTypingEffect();
    initScrollAnimations();
    initSkillBars();
    initPokemonAnimation();
    initScrollReveal();
    initContactForm();
    initMobileMenu();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Typing effect for hero section
function initTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');
    const roles = ['Web Developer', 'Electronics Enthusiast', 'Tech Learner'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 150;
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// Smooth scrolling for navbar links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Pokemon animation with scroll reactivity
function initPokemonAnimation() {
    const pikachu = document.getElementById('pikachu');
    let speed = 0.02; // Base speed multiplier

    function updatePokemonPosition() {
        const scrolled = (window.pageYOffset) / window.innerHeight;
        const newSpeed = Math.max(0.01, 0.03 - scrolled * 0.005);
        
        pikachu.style.animationDuration = `${20 / newSpeed}s`;
        pikachu.style.transform = `translateX(-100px) rotateY(${scrolled * 360}deg) scale(${1 + scrolled * 0.1})`;
    }

    window.addEventListener('scroll', updatePokemonPosition);
    updatePokemonPosition();
}

// Scroll reveal animations
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    document.querySelectorAll('section, .skill-card, .project-card').forEach(el => {
        observer.observe(el);
    });
}

// Skill bar animations
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                skillBar.style.width = width + '%';
            }
        });
    });

    skillBars.forEach(bar => observer.observe(bar));
}

// Contact form handling
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        const button = form.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        
        button.textContent = 'Sending...';
        button.disabled = true;
        
        // Reset after 2 seconds (simulate API call)
        setTimeout(() => {
            button.textContent = 'Message Sent! 🎉';
            button.style.background = 'linear-gradient(45deg, #10b981, #059669)';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '';
                form.reset();
            }, 2000);
        }, 2000);
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Parallax background effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.pokemon-bg');
    const speed = scrolled * 0.5;
    
    parallax.style.transform = `translateY(${speed}px)`;
});

// Additional scroll animations
function initScrollAnimations() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Navbar background opacity
        const navbar = document.getElementById('navbar');
        const opacity = Math.min(0.98, 0.8 + scrolled * 0.0005);
        navbar.style.background = `rgba(10, 10, 10, ${opacity})`;
        
        // Hero section fade out effect
        const hero = document.querySelector('.hero');
        const heroOpacity = Math.max(0.3, 1 - scrolled * 0.001);
        hero.style.opacity = heroOpacity;
    });
}

// Add mouse move glow effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        btn.style.setProperty('--mouse-x', `${x}px`);
        btn.style.setProperty('--mouse-y', `${y}px`);
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--mouse-x', '50%');
        btn.style.setProperty('--mouse-y', '50%');
    });
});

// Performance optimization - throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
    // Scroll event handlers here if needed
}, 16);

// Window resize handler
window.addEventListener('resize', () => {
    // Recalculate pokemon position on resize
    initPokemonAnimation();
});

// Easter egg: Pokemon speed boost on double click
document.addEventListener('dblclick', (e) => {
    const pikachu = document.getElementById('pikachu');
    pikachu.style.animationDuration = '5s';
    
    setTimeout(() => {
        pikachu.style.animationDuration = '20s';
    }, 3000);
});

// Preload critical animations
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelector('.hero-content').style.opacity = '1';
    }, 500);
});

// Export functions for external use (if needed)
window.portfolioAPI = {
    refreshAnimations: initScrollReveal,
    resetTyping: initTypingEffect
};