// Data for destinations and packages
const destinations = [
    {
        id: 1,
        name: "Bali, Indonesia",
        description: "Tropical paradise with beautiful beaches and rich culture",
        image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$1,299",
        rating: 4.8
    },
    {
        id: 2,
        name: "Swiss Alps",
        description: "Majestic mountains and charming alpine villages",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$2,499",
        rating: 4.9
    },
    {
        id: 3,
        name: "Santorini, Greece",
        description: "White-washed buildings with stunning sunset views",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$1,799",
        rating: 4.7
    },
    {
        id: 4,
        name: "Kyoto, Japan",
        description: "Ancient temples and traditional Japanese culture",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$2,199",
        rating: 4.6
    }
];

const packages = [
    {
        id: 1,
        name: "Romantic Getaway",
        description: "Perfect for couples looking for a romantic escape",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$1,599",
        duration: "7 Days",
        tag: "Popular",
        features: ["Luxury Hotel", "Couples Spa", "Private Tours"]
    },
    {
        id: 2,
        name: "Family Adventure",
        description: "Fun-filled activities for the whole family",
        image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$2,299",
        duration: "10 Days",
        tag: "Family",
        features: ["Kids Club", "Family Suites", "Theme Parks"]
    },
    {
        id: 3,
        name: "Luxury Retreat",
        description: "Ultimate luxury experience with premium services",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        price: "$4,999",
        duration: "14 Days",
        tag: "Luxury",
        features: ["5-Star Hotels", "Private Chef", "VIP Services"]
    }
];

// DOM Elements
const destinationsGrid = document.querySelector('.destinations-grid');
const packagesGrid = document.querySelector('.packages-grid');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const bookingModal = document.getElementById('bookingModal');
const closeModal = document.querySelector('.close-modal');
const bookButtons = document.querySelectorAll('.btn-book, .btn-package');
const bookingForm = document.getElementById('bookingForm');
const searchButton = document.querySelector('.btn-search');
const testimonialSlider = document.querySelector('.testimonial-slider');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const newsletterForm = document.querySelector('.newsletter');

// Render Destinations
function renderDestinations() {
    destinationsGrid.innerHTML = destinations.map(destination => `
        <div class="destination-card">
            <div class="destination-img" style="background-image: url('${destination.image}')"></div>
            <div class="destination-info">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="price">
                    <span>${destination.price}</span>
                    <button class="btn-details" onclick="showDestination(${destination.id})">View Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Packages
function renderPackages() {
    packagesGrid.innerHTML = packages.map(pkg => `
        <div class="package-card">
            <div class="package-header" style="background-image: url('${pkg.image}')">
                <span class="package-tag">${pkg.tag}</span>
            </div>
            <div class="package-content">
                <h3>${pkg.name}</h3>
                <p>${pkg.description}</p>
                <div class="package-details">
                    <div class="detail-item">
                        <i class="far fa-calendar"></i>
                        <span>${pkg.duration}</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-user-friends"></i>
                        <span>${pkg.features.length} Features</span>
                    </div>
                </div>
                <div class="package-price">
                    <span>${pkg.price}</span>
                    <button class="btn-package" onclick="bookPackage(${pkg.id})">Book Now</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showTestimonial(index) {
    testimonials.forEach(testimonial => {
        testimonial.classList.remove('active');
    });
    testimonials[index].classList.add('active');
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'white';
    navLinks.style.padding = '20px';
    navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
});

// Modal Functions
function openModal() {
    bookingModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
    bookingModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event Listeners
closeModal.addEventListener('click', closeModalFunc);
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModalFunc();
});

bookButtons.forEach(button => {
    button.addEventListener('click', openModal);
});

// Form Submission
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your booking! We will contact you shortly.');
    closeModalFunc();
    bookingForm.reset();
});

// Search Functionality
searchButton.addEventListener('click', () => {
    const searchInput = document.querySelector('.search-box input[type="text"]').value;
    if (searchInput) {
        alert(`Searching for: ${searchInput}`);
    }
});

// Testimonial Slider Controls
prevButton.addEventListener('click', prevTestimonial);
nextButton.addEventListener('click', nextTestimonial);

// Auto-slide testimonials
setInterval(nextTestimonial, 5000);

// Newsletter Subscription
newsletterForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    if (email) {
        alert(`Thank you for subscribing with: ${email}`);
        this.reset();
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        }
    });
});

// Destination Details Function
function showDestination(id) {
    const destination = destinations.find(d => d.id === id);
    if (destination) {
        alert(`Destination: ${destination.name}\nPrice: ${destination.price}\nRating: ${destination.rating}/5.0\n\n${destination.description}`);
    }
}

// Package Booking Function
function bookPackage(id) {
    const pkg = packages.find(p => p.id === id);
    if (pkg) {
        alert(`Booking: ${pkg.name}\nPrice: ${pkg.price}\nDuration: ${pkg.duration}\n\nFeatures:\n${pkg.features.join('\n')}`);
        openModal();
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    renderPackages();
    showTestimonial(0);
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }
    });
    
    // Window resize handler
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'row';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.boxShadow = 'none';
        }
    });
});