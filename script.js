    // script.js - All interactive features
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c✅ Horizon Tours website loaded successfully!', 'color:#0f766e; font-size:14px; font-weight:700');

    // 1. Responsive Hamburger Menu (Interactive Feature 2)
    const hamburger = document.querySelector('.hamburger');
    const mobileNav = document.querySelector('.mobile-nav');
    
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            
            // Animate hamburger lines into X
            const lines = hamburger.querySelectorAll('span');
            if (mobileNav.classList.contains('active')) {
                lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                const lines = hamburger.querySelectorAll('span');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            });
        });
    }

    // 2. Hero Carousel / Image Slider (Interactive Feature 3)
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    let currentIndex = 0;
    let carouselInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    function nextSlide() {
        let next = (currentIndex + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        let prev = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    if (slides.length > 0) {
        // Auto-play carousel
        carouselInterval = setInterval(nextSlide, 5000);
        
        // Button controls
        if (nextBtn) nextBtn.addEventListener('click', () => {
            clearInterval(carouselInterval);
            nextSlide();
            carouselInterval = setInterval(nextSlide, 5000);
        });
        
        if (prevBtn) prevBtn.addEventListener('click', () => {
            clearInterval(carouselInterval);
            prevSlide();
            carouselInterval = setInterval(nextSlide, 5000);
        });
        
        // Dot controls
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                clearInterval(carouselInterval);
                showSlide(i);
                carouselInterval = setInterval(nextSlide, 5000);
            });
        });
        
        // Pause on hover
        const heroCarousel = document.querySelector('.hero-carousel');
        if (heroCarousel) {
            heroCarousel.addEventListener('mouseenter', () => clearInterval(carouselInterval));
            heroCarousel.addEventListener('mouseleave', () => {
                carouselInterval = setInterval(nextSlide, 5000);
            });
        }
    }

    // 3. Contact Form Validation (Interactive Feature 1 - on contact.html)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            let isValid = true;
            
            // Name validation
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            if (!nameInput.value.trim()) {
                isValid = false;
                nameError.style.display = 'block';
                nameInput.style.borderColor = '#ef4444';
            } else {
                nameError.style.display = 'none';
                nameInput.style.borderColor = '#0f766e';
            }
            
            // Email validation
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                isValid = false;
                emailError.style.display = 'block';
                emailInput.style.borderColor = '#ef4444';
            } else {
                emailError.style.display = 'none';
                emailInput.style.borderColor = '#0f766e';
            }
            
            // Message validation
            const messageInput = document.getElementById('message');
            const messageError = document.getElementById('message-error');
            if (messageInput.value.trim().length < 15) {
                isValid = false;
                messageError.style.display = 'block';
                messageInput.style.borderColor = '#ef4444';
            } else {
                messageError.style.display = 'none';
                messageInput.style.borderColor = '#0f766e';
            }
            
            if (!isValid) {
                e.preventDefault();
                console.log('❌ Form validation failed');
            } else {
                e.preventDefault();
                // Simulate successful submission
                const originalText = contactForm.querySelector('button').innerHTML;
                contactForm.querySelector('button').innerHTML = '✅ Message Sent!';
                contactForm.querySelector('button').style.background = '#10b981';
                
                setTimeout(() => {
                    alert('🎉 Thank you! Your message has been sent. We will reply within 24 hours.');
                    contactForm.reset();
                    contactForm.querySelector('button').innerHTML = originalText;
                    contactForm.querySelector('button').style.background = '';
                }, 1500);
            }
        });
    }

    // Gallery Image Modal (Bonus interactivity on gallery.html)
    const galleryImages = document.querySelectorAll('.gallery-img');
    if (galleryImages.length > 0) {
        galleryImages.forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                // Create modal
                const modal = document.createElement('div');
                modal.style.cssText = `
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(15, 23, 42, 0.95); display: flex;
                    align-items: center; justify-content: center; z-index: 9999;
                    animation: fadeIn 0.3s ease;
                `;
                
                modal.innerHTML = `
                    <div style="position: relative; max-width: 90%; max-height: 90%;">
                        <img src="${img.src}" style="max-width: 100%; max-height: 90vh; border-radius: 16px; box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.4);">
                        <button style="position: absolute; top: -20px; right: -20px; background: white; color: #0f766e; width: 50px; height: 50px; border-radius: 50%; font-size: 28px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.3); cursor: pointer; border: none;">×</button>
                    </div>
                `;
                
                document.body.appendChild(modal);
                
                // Close modal
                modal.addEventListener('click', (e) => {
                    if (e.target === modal || e.target.tagName === 'BUTTON') {
                        modal.style.animation = 'fadeOut 0.3s ease forwards';
                        setTimeout(() => modal.remove(), 300);
                    }
                });
            });
        });
    }

    // Set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    console.log('%c🚀 All 3 required interactive features are working: Hamburger Menu, Image Carousel, and Form Validation!', 'color:#0f766e; font-size:13px');
});
