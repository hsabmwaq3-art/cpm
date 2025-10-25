// JavaScript for Arabic Car Services UAE Website

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(44, 62, 80, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #2c3e50, #34495e)';
            header.style.backdropFilter = 'none';
        }
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link[href^="#"]');

    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(navItem => {
                    navItem.classList.remove('active');
                    if (navItem.getAttribute('href') === `#${sectionId}`) {
                        navItem.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);

    // Contact form handling
    const contactForm = document.querySelector('.form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const location = formData.get('location');
            const message = formData.get('message');

            // Create WhatsApp message
            const whatsappMessage = `
مرحباً، أريد طلب خدمة:
الاسم: ${name}
الهاتف: ${phone}
نوع الخدمة: ${service}
الموقع: ${location}
الرسالة: ${message}
            `.trim();

            const whatsappUrl = `https://wa.me/971556337782?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');

            // Show success message
            showNotification('تم إرسال طلبكم بنجاح! سيتم التواصل معكم قريباً.', 'success');
            
            // Reset form
            this.reset();
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add notification styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    max-width: 350px;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-success {
                    border-left: 4px solid #27ae60;
                }
                .notification-info {
                    border-left: 4px solid #3498db;
                }
                .notification-content {
                    padding: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .notification-content i {
                    color: #27ae60;
                    font-size: 1.2rem;
                }
                .notification-close {
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    margin-right: auto;
                    color: #666;
                }
                .notification-close:hover {
                    color: #e74c3c;
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Phone number click tracking
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            // Track phone calls (can be integrated with analytics)
            console.log('Phone call initiated:', this.href);
        });
    });

    // WhatsApp click tracking
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            // Track WhatsApp clicks (can be integrated with analytics)
            console.log('WhatsApp opened:', this.href);
        });
    });

    // Service cards hover effect
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Location cards hover effect
    const locationCards = document.querySelectorAll('.location-card');
    locationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const img = this.querySelector('.location-image img');
            if (img) {
                img.style.transform = 'scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const img = this.querySelector('.location-image img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .location-card, .feature-box, .contact-item');
    animateElements.forEach(el => observer.observe(el));

    // Loading screen (if needed)
    window.addEventListener('load', function() {
        const loadingScreen = document.querySelector('.loading-screen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => loadingScreen.remove(), 500);
        }
    });

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 180px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        transform: scale(0);
        transition: all 0.3s ease;
        z-index: 1000;
    `;

    document.body.appendChild(backToTopBtn);

    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.style.transform = 'scale(1)';
        } else {
            backToTopBtn.style.transform = 'scale(0)';
        }
    });

    // Back to top functionality
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Emergency contact popup
    function createEmergencyPopup() {
        const popup = document.createElement('div');
        popup.id = 'emergency-popup';
        popup.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
            z-index: 10001;
            text-align: center;
            max-width: 400px;
            width: 90%;
        `;
        
        popup.innerHTML = `
            <h3 style="color: #e74c3c; margin-bottom: 1rem;">
                <i class="fas fa-exclamation-triangle"></i> حالة طوارئ؟
            </h3>
            <p style="margin-bottom: 1.5rem; color: #666;">
                للحالات الطارئة، اتصل بنا فوراً أو راسلنا عبر واتساب
            </p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <a href="tel:0556337782" class="btn btn-primary">
                    <i class="fas fa-phone"></i> اتصل فوراً
                </a>
                <a href="https://wa.me/971556337782?text=حالة طوارئ - أحتاج مساعدة فورية" class="btn btn-secondary" target="_blank">
                    <i class="fab fa-whatsapp"></i> واتساب
                </a>
            </div>
            <button onclick="closeEmergencyPopup()" style="
                position: absolute;
                top: 10px;
                left: 10px;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
            ">&times;</button>
        `;

        const overlay = document.createElement('div');
        overlay.id = 'emergency-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 10000;
        `;

        document.body.appendChild(overlay);
        document.body.appendChild(popup);

        overlay.addEventListener('click', closeEmergencyPopup);
    }

    // Close emergency popup
    window.closeEmergencyPopup = function() {
        const popup = document.getElementById('emergency-popup');
        const overlay = document.getElementById('emergency-overlay');
        if (popup) popup.remove();
        if (overlay) overlay.remove();
    };

    // Show emergency popup after 30 seconds on first visit
    if (!sessionStorage.getItem('emergencyPopupShown')) {
        setTimeout(() => {
            createEmergencyPopup();
            sessionStorage.setItem('emergencyPopupShown', 'true');
        }, 30000);
    }

    // Service area checker
    function checkServiceArea() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // UAE coordinates bounds
                const uaeBounds = {
                    north: 26.0,
                    south: 22.5,
                    east: 56.5,
                    west: 51.0
                };

                if (lat >= uaeBounds.south && lat <= uaeBounds.north && 
                    lng >= uaeBounds.west && lng <= uaeBounds.east) {
                    showNotification('نحن نخدم منطقتكم! اتصلوا بنا الآن', 'success');
                } else {
                    showNotification('للأسف، نحن نخدم دولة الإمارات فقط حالياً', 'info');
                }
            });
        }
    }

    // Check service area after 10 seconds
    setTimeout(checkServiceArea, 10000);

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close mobile menu
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
            // Close emergency popup
            closeEmergencyPopup();
        }
    });

    // Add touch events for mobile
    let touchStartY = 0;
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchmove', function(e) {
        const touchY = e.touches[0].clientY;
        const touchDiff = touchStartY - touchY;

        // Hide/show header on scroll
        if (touchDiff > 50) {
            header.style.transform = 'translateY(-100%)';
        } else if (touchDiff < -50) {
            header.style.transform = 'translateY(0)';
        }
    });

    // Performance optimization - lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    console.log('Car Services UAE Website Loaded Successfully');
});

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    // Integration with Google Analytics or other tracking services
    console.log('Event tracked:', eventName, eventData);
}

// Schema markup for local business
const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "خدمات السيارات الإمارات",
    "image": "https://example.com/logo.jpg",
    "telephone": "0556337782",
    "address": {
        "@type": "PostalAddress",
        "addressCountry": "AE",
        "addressRegion": "دولة الإمارات العربية المتحدة"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": "25.2048",
        "longitude": "55.2708"
    },
    "url": "https://carservices-uae.com",
    "priceRange": "$$",
    "openingHours": "Mo-Su 00:00-23:59",
    "description": "خدمات السيارات المتخصصة في جميع إمارات دولة الإمارات العربية المتحدة"
};

// Add schema to page
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(businessSchema);
document.head.appendChild(script);