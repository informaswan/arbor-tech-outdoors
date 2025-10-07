// ========== ARBOR TECH OUTDOORS - MAIN JAVASCRIPT FILE ==========

// ========== NAVIGATION FUNCTIONALITY ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-links a');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    const isExpanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', isExpanded);
    
    // Prevent body scroll when menu is open on mobile
    if (isExpanded) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Close mobile menu when clicking a nav link
navItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// Close mobile menu on window resize to desktop size
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ========== PAGE NAVIGATION ==========
const pages = document.querySelectorAll('.page');

function showPage(pageId) {
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.remove('hidden');
        } else {
            page.classList.add('hidden');
        }
    });
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle navigation clicks
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const href = item.getAttribute('href').substring(1);
        showPage(href);
        
        // Update active state
        navItems.forEach(link => link.classList.remove('active'));
        item.classList.add('active');
        
        // Update URL without page reload
        if (history.pushState) {
            history.pushState(null, null, '#' + href);
        }
    });
});

// Handle browser back/forward buttons
window.addEventListener('popstate', () => {
    const hash = window.location.hash.substring(1) || 'home';
    showPage(hash);
});

// ========== SMOOTH SCROLL TO CONTACT ==========
function scrollToContact() {
    const contactSection = document.getElementById('contact-form');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========== FORM SUBMISSION HANDLER ==========
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get the form that was submitted
    const form = event.target;
    const messageDiv = form.querySelector('.form-message');
    
    // Get form data
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Log form data (in production, this would be sent to a server)
    console.log('Form submitted:', data);
    
    // Show success message
    messageDiv.classList.add('show');
    
    // Reset form
    form.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 5000);
    
    // Optional: Send to server
    // submitToServer(data);
}

// ========== ACCESSIBILITY: KEYBOARD NAVIGATION ==========
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ========== PERFORMANCE: LAZY LOAD IMAGES ==========
// This function will lazy load images if you add any with data-src attributes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== SCROLL ANIMATIONS ==========
// Add fade-in animation to elements as they scroll into view
if ('IntersectionObserver' in window) {
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe service cards and feature cards
    document.querySelectorAll('.service-card, .feature, .team-member').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animateOnScroll.observe(element);
    });
}

// Add animated class styles
const style = document.createElement('style');
style.textContent = `
    .animated {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ========== SMOOTH SCROLLING FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#home' && href !== '#about' && href !== '#contact') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== INITIALIZE: SHOW HOME PAGE BY DEFAULT ==========
// Check if there's a hash in the URL, otherwise show home
const initialPage = window.location.hash.substring(1) || 'home';
showPage(initialPage);

// ========== FORM VALIDATION ENHANCEMENT ==========
// Add real-time validation feedback
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.validity.valid) {
                input.style.borderColor = 'var(--accent-green)';
            } else if (input.value !== '') {
                input.style.borderColor = '#e74c3c';
            }
        });
        
        input.addEventListener('input', () => {
            if (input.style.borderColor === '#e74c3c' && input.validity.valid) {
                input.style.borderColor = 'var(--border-color)';
            }
        });
    });
});

// ========== PERFORMANCE: DEBOUNCE FUNCTION ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== MOBILE TOUCH OPTIMIZATIONS ==========
// Prevent double-tap zoom on buttons
const buttons = document.querySelectorAll('button, .cta-button');
buttons.forEach(button => {
    button.addEventListener('touchend', (e) => {
        e.preventDefault();
        button.click();
    });
});

// ========== CONSOLE MESSAGE ==========
console.log('%c🌲 Arbor Tech Outdoors', 'color: #2d5016; font-size: 20px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #4a7c2c; font-size: 14px;');
console.log('%cProfessional Tree Services in Traverse City & Northern Michigan', 'color: #6b9b4d; font-size: 12px;');

// ========== ERROR HANDLING ==========
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// ========== EXPORT FUNCTIONS FOR INLINE USE ==========
// Make functions available globally for inline onclick handlers
window.scrollToContact = scrollToContact;
window.handleFormSubmit = handleFormSubmit;