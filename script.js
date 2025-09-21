

function startLiveChat() {
    // This is a placeholder for live chat integration
    // You would integrate with a service like Intercom, Zendesk, etc.
    alert('Live chat feature coming soon! Please contact us via WhatsApp for immediate assistance.');
}

// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Auto slide
setInterval(nextSlide, 5000);

// FAQ toggle functionality
function toggleFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        const answer = item.querySelector('p');

        question.addEventListener('click', () => {
            // Close all other answers
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('p').style.display = 'none';
                }
            });

            // Toggle current answer
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });
}

// Newsletter form submission
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;

    // Here you would typically send the email to your backend
    alert(`Thank you for subscribing! We'll send updates to ${email}`);
    event.target.reset();
}

// Contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    const name = event.target.querySelector('#name').value;
    const phone = event.target.querySelector('#phone').value;
    const message = event.target.querySelector('#message').value;

    // Here you would typically send the data to your backend
    alert(`Thank you ${name}! We have received your message and will contact you at ${phone} soon.`);
    event.target.reset();
}

// Hamburger menu toggle
function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('open');
}

// Filter functionality
function filterByData() {
    const dataFilter = document.getElementById('data-filter').value;
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const cardData = card.getAttribute('data-data');
        if (dataFilter === 'all' || cardData === dataFilter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterByPrice() {
    const priceFilter = document.getElementById('price-filter').value;
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const cardPrice = card.getAttribute('data-price');
        if (priceFilter === 'all' || cardPrice === priceFilter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function resetFilters() {
    document.getElementById('data-filter').value = 'all';
    document.getElementById('price-filter').value = 'all';
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.display = 'block';
    });
}

// Calculator functionality
function calculateDataUsage() {
    // Get input values
    const browsing = parseFloat(document.getElementById('browsing').value) || 0;
    const streaming = parseFloat(document.getElementById('streaming').value) || 0;
    const gaming = parseFloat(document.getElementById('gaming').value) || 0;
    const social = parseFloat(document.getElementById('social').value) || 0;
    const downloads = parseFloat(document.getElementById('downloads').value) || 0;

    // Data consumption rates (GB per hour/day)
    const browsingRate = 0.1; // GB per hour
    const streamingRate = 1.5; // GB per hour (SD quality)
    const gamingRate = 0.5; // GB per hour
    const socialRate = 0.05; // GB per hour

    // Calculate daily usage
    const dailyBrowsing = browsing * browsingRate;
    const dailyStreaming = streaming * streamingRate;
    const dailyGaming = gaming * gamingRate;
    const dailySocial = social * socialRate;
    const weeklyDownloads = downloads;

    const dailyTotal = dailyBrowsing + dailyStreaming + dailyGaming + dailySocial + (weeklyDownloads / 7);
    const monthlyTotal = dailyTotal * 30;

    // Display results
    document.getElementById('daily-usage').textContent = dailyTotal.toFixed(2) + ' GB';
    document.getElementById('monthly-usage').textContent = monthlyTotal.toFixed(2) + ' GB';

    // Recommend plan
    let recommendedPlan = 'None';
    if (monthlyTotal <= 1) {
        recommendedPlan = '1GB Plan';
    } else if (monthlyTotal <= 7) {
        recommendedPlan = '7GB Plan';
    } else if (monthlyTotal <= 22) {
        recommendedPlan = '22GB Plan';
    } else if (monthlyTotal <= 44) {
        recommendedPlan = '44GB Plan';
    } else {
        recommendedPlan = '77GB Plan';
    }

    document.getElementById('recommended-plan').textContent = recommendedPlan;
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize FAQ toggle
    toggleFAQ();

    // Handle newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Handle contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
});