// ================================
// PHOTO CAROUSEL
// ================================
class PhotoCarousel {
    constructor() {
        this.track = document.getElementById('photoCarousel');
        this.slides = Array.from(this.track.children);
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.indicatorsContainer = document.getElementById('indicators');

        this.currentIndex = 0;
        this.slideCount = this.slides.length;

        this.init();
    }

    init() {
        // Create indicators
        this.slides.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.classList.add('carousel-indicator');
            if (index === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => this.goToSlide(index));
            this.indicatorsContainer.appendChild(indicator);
        });

        this.indicators = Array.from(this.indicatorsContainer.children);

        // Event listeners
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Auto-advance every 5 seconds
        this.autoAdvance = setInterval(() => this.nextSlide(), 5000);

        // Pause on hover
        this.track.addEventListener('mouseenter', () => {
            clearInterval(this.autoAdvance);
        });

        this.track.addEventListener('mouseleave', () => {
            this.autoAdvance = setInterval(() => this.nextSlide(), 5000);
        });
    }

    goToSlide(index) {
        this.currentIndex = index;
        const offset = -100 * index;
        this.track.style.transform = `translateX(${offset}%)`;

        // Update indicators
        this.indicators.forEach((indicator, i) => {
            if (i === index) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }

    nextSlide() {
        this.currentIndex = (this.currentIndex + 1) % this.slideCount;
        this.goToSlide(this.currentIndex);
    }

    prevSlide() {
        this.currentIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
        this.goToSlide(this.currentIndex);
    }
}

// ================================
// REVIEWS CAROUSEL (Infinite Loop)
// ================================
class ReviewsCarousel {
    constructor() {
        this.track = document.querySelector('.reviews-track');
        if (!this.track) return;

        // Clone all review cards to create seamless loop
        const reviews = Array.from(this.track.children);
        reviews.forEach(review => {
            const clone = review.cloneNode(true);
            this.track.appendChild(clone);
        });
    }
}

// ================================
// SMOOTH SCROLL FOR NAVIGATION
// ================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// NAVBAR SCROLL EFFECT
// ================================
function initNavbarScroll() {
    const nav = document.querySelector('.nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            nav.style.background = 'rgba(13, 13, 13, 0.98)';
        } else {
            nav.style.background = 'rgba(13, 13, 13, 0.95)';
        }

        lastScroll = currentScroll;
    });
}

// ================================
// FADE-IN ANIMATION ON SCROLL
// ================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.about, .menu, .location');
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(element);
    });
}

// ================================
// INITIALIZE ON DOM READY
// ================================
document.addEventListener('DOMContentLoaded', () => {
    new PhotoCarousel();
    new ReviewsCarousel();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
});
