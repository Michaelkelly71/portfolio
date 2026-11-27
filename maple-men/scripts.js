window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    // Trigger animations on scroll
    const sections = document.querySelectorAll('.about, .members, .listen, .tour, .booking, .newsletter');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionBottom = section.getBoundingClientRect().bottom;
        
        // Check if section is in viewport
        if (sectionTop < window.innerHeight * 0.75 && sectionBottom > 0) {
            section.classList.add('visible');
        }
    });
});

const leavesContainer = document.getElementById('leaves');
const membersLeavesContainer = document.getElementById('membersLeaves');
const tourLeavesContainer = document.getElementById('tourLeaves');
const leafSVG = `<svg viewBox="0 0 48 48" fill="#D4A03C" xmlns="http://www.w3.org/2000/svg"><path d="M24 4C24 4 28 10 28 16C28 18 27 20 24 22C21 20 20 18 20 16C20 10 24 4 24 4Z"/><path d="M24 22C24 22 16 24 12 28C10 30 9 33 10 36C14 36 17 35 20 32C22 30 24 26 24 22Z"/><path d="M24 22C24 22 32 24 36 28C38 30 39 33 38 36C34 36 31 35 28 32C26 30 24 26 24 22Z"/><path d="M24 22V44" stroke="#8B2500" stroke-width="2" fill="none"/></svg>`;

function createLeavesIn(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'leaf';
        leaf.innerHTML = leafSVG;
        leaf.style.left = Math.random() * 100 + '%';
        leaf.style.width = 40 + Math.random() * 40 + 'px';
        leaf.style.animationDuration = 14 + Math.random() * 15 + 's';
        leaf.style.animationDelay = Math.random() * 0 + 's';
        container.appendChild(leaf);
    }
}

// Create leaves on page load
window.addEventListener('load', () => {
    createLeavesIn(leavesContainer, 20);
    createLeavesIn(membersLeavesContainer, 20);
    createLeavesIn(tourLeavesContainer, 20);
});

const soundWaves = document.getElementById('soundWaves');
if (soundWaves) {
    for (let i = 0; i < 80; i++) {
        const bar = document.createElement('div');
        bar.className = 'wave-bar';
        bar.style.setProperty('--height', 20 + Math.random() * 120 + 'px');
        bar.style.animationDelay = Math.random() * 1.2 + 's';
        soundWaves.appendChild(bar);
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Close mobile menu if open
            const mobileNav = document.querySelector('.mobile-nav');
            const mobileMenu = document.querySelector('.mobile-menu');
            if (mobileNav && mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        }
    });
});

// Mobile Menu
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav');
    
    // Create mobile nav overlay
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
        <a href="#about">About</a>
        <a href="#members">The Voices</a>
        <a href="#listen">Listen</a>
        <a href="#tour">Tour</a>
        <a href="#booking" class="mobile-cta">Book Us</a>
    `;
    document.body.appendChild(mobileNav);
    
    mobileMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        mobileNav.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
});

// About section carousel
function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.carousel-indicators .indicator');
    const carousel = document.querySelector('.about-carousel');
    let currentSlide = 0;
    
    if (slides.length === 0) return;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (indicators[i]) indicators[i].classList.remove('active');
        });
        slides[index].classList.add('active');
        if (indicators[index]) indicators[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto-advance every 2 seconds
    setInterval(nextSlide, 4000);
    
    // Click on indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Click on carousel to go to next slide
    if (carousel) {
        carousel.addEventListener('click', () => {
            nextSlide();
        });
        carousel.style.cursor = 'pointer';
    }
}

window.addEventListener('load', initCarousel);

// Initialize EmailJS - You need to sign up at https://www.emailjs.com/ and replace these values
// 1. Create account at emailjs.com
// 2. Add email service (Gmail, Outlook, etc.)
// 3. Create email template with variables: {{from_name}}, {{from_email}}, {{event_type}}, {{datetime}}, {{venue}}, {{venue_coords}}, {{message}}
// 4. Replace YOUR_PUBLIC_KEY, YOUR_SERVICE_ID, YOUR_TEMPLATE_ID below
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

// Initialize EmailJS
(function() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
})();

// Google Maps Variables
let googleMap = null;
let googleMarker = null;
let geocoder = null;

// Initialize Google Map - called by Google Maps API callback
function initGoogleMap() {
    const mapContainer = document.getElementById('locationMap');
    if (!mapContainer) return;
    
    // Default location (Toronto)
    const defaultLocation = { lat: 43.6532, lng: -79.3832 };
    
    // Initialize geocoder
    geocoder = new google.maps.Geocoder();
    
    // Create map
    googleMap = new google.maps.Map(mapContainer, {
        center: defaultLocation,
        zoom: 12,
        styles: [
            { elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
            { elementType: "labels.text.stroke", stylers: [{ color: "#1a1a1a" }] },
            { elementType: "labels.text.fill", stylers: [{ color: "#8B0000" }] },
            { featureType: "road", elementType: "geometry", stylers: [{ color: "#2c2c2c" }] },
            { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#666666" }] },
            { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e0e0e" }] },
            { featureType: "poi", elementType: "labels", stylers: [{ visibility: "off" }] }
        ],
        disableDefaultUI: false,
        zoomControl: true,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false
    });
    
    // Try to get user's current location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                googleMap.setCenter(userLocation);
                googleMap.setZoom(14);
                
                // Add a blue circle to show current location
                new google.maps.Circle({
                    strokeColor: '#4285F4',
                    strokeOpacity: 0.8,
                    strokeWeight: 2,
                    fillColor: '#4285F4',
                    fillOpacity: 0.35,
                    map: googleMap,
                    center: userLocation,
                    radius: 100
                });
            },
            function(error) {
                console.log('Geolocation error:', error.message);
                // Stay at default Toronto location
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }
    
    // Click on map to select location
    googleMap.addListener('click', function(e) {
        placeMarker(e.latLng);
    });
}

// Place marker and get address
function placeMarker(location) {
    // Remove existing marker
    if (googleMarker) {
        googleMarker.setMap(null);
    }
    
    // Create custom marker
    googleMarker = new google.maps.Marker({
        position: location,
        map: googleMap,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: '#8B0000',
            fillOpacity: 1,
            strokeColor: '#FFFFFF',
            strokeWeight: 3
        },
        animation: google.maps.Animation.DROP
    });
    
    // Store coordinates
    const lat = location.lat();
    const lng = location.lng();
    document.getElementById('venueCoords').value = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
    
    // Reverse geocode to get address
    geocoder.geocode({ location: location }, function(results, status) {
        if (status === 'OK' && results[0]) {
            document.getElementById('venue').value = results[0].formatted_address;
        } else {
            document.getElementById('venue').value = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        }
    });
}

// Booking Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');
    
    // Helper function to show form message
    function showFormMessage(message, isSuccess) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + (isSuccess ? 'success' : 'error');
        
        // Auto-hide success messages after 5 seconds
        if (isSuccess) {
            setTimeout(() => {
                formMessage.className = 'form-message';
            }, 5000);
        }
    }
    
    // Helper function to hide form message
    function hideFormMessage() {
        formMessage.className = 'form-message';
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Hide any previous message
            hideFormMessage();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const eventType = document.getElementById('event-type').value;
            const datetime = document.getElementById('datetime').value;
            const venue = document.getElementById('venue').value;
            const message = document.getElementById('message').value;
            
            // Set reply-to field so you can reply directly to the booker
            document.getElementById('replyto').value = email;
            
            // Validate venue
            if (!venue) {
                showFormMessage('Please enter a venue location.', false);
                return;
            }
            
            // Parse date for upcoming shows
            const dateObj = new Date(datetime);
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const month = months[dateObj.getMonth()];
            const day = String(dateObj.getDate()).padStart(2, '0');
            
            // Add to upcoming shows
            addToUpcomingShows(month, day, eventType, venue);
            
            // Show loading state
            const submitBtn = bookingForm.querySelector('.booking-submit');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Send via Web3Forms
            const formData = new FormData(bookingForm);
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showFormMessage('Thank you! Your booking request has been sent successfully. We\'ll get back to you soon.', true);
                    bookingForm.reset();
                } else {
                    console.error('Web3Forms Error:', data);
                    showFormMessage('Sorry, there was an error sending your request. Please try again or email us directly.', false);
                }
            })
            .catch(error => {
                console.error('Submission Error:', error);
                showFormMessage('Sorry, there was an error sending your request. Please try again or email us directly.', false);
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }
});

// Add booking to upcoming shows
function addToUpcomingShows(month, day, eventType, venue) {
    const tourList = document.querySelector('.tour-list');
    
    if (tourList) {
        // Shorten venue name for display
        const shortVenue = venue.split(',').slice(0, 2).join(',');
        
        const newShow = document.createElement('div');
        newShow.className = 'tour-item';
        newShow.innerHTML = `
            <div class="tour-date">
                <span class="tour-month">${month}</span>
                <span class="tour-day">${day}</span>
            </div>
            <div class="tour-venue">
                <h4>${eventType}</h4>
                <p>${shortVenue}</p>
            </div>
            <span class="tour-tickets pending">Pending</span>
        `;
        
        // Add to the beginning of the list
        tourList.insertBefore(newShow, tourList.firstChild);
        
        // Add animation
        newShow.style.opacity = '0';
        newShow.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            newShow.style.transition = 'all 0.5s ease';
            newShow.style.opacity = '1';
            newShow.style.transform = 'translateX(0)';
        }, 100);
    }
}

// Note: Booking and Newsletter form handlers are now in index.html with Firebase integration