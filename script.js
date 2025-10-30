// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileMenu.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'rotate(0)';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'rotate(0)';
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileMenu.querySelectorAll('span');
        spans[0].style.transform = 'rotate(0)';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'rotate(0)';
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Newsletter Download Button
const downloadBtn = document.querySelector('.download-btn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        // In a real implementation, this would trigger a PDF download
        alert('Newsletter download will be available soon! Please check back later or contact us for a copy.');
        
        // Placeholder for actual download functionality:
        // window.location.href = 'path/to/newsletter.pdf';
    });
}

// Event Enrollment Form Submission
const eventForm = document.getElementById('eventForm');
const formMessage = document.getElementById('formMessage');

if (eventForm) {
    eventForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const event = document.getElementById('event').value;
        
        // Basic validation
        if (!fullName || !email || !phone || !event) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please fill in all fields!';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please enter a valid email address!';
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\+\-\(\)]+$/;
        if (!phoneRegex.test(phone)) {
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Please enter a valid phone number!';
            return;
        }
        
        // Prepare email data
        const eventNames = {
            'funrun': 'Annual Fun Run - December 2025',
            'workshop': 'Study Workshop - November 2025'
        };
        
        const emailSubject = `Event Enrollment: ${eventNames[event]}`;
        const emailBody = `
New Event Enrollment Submission:

Name: ${fullName}
Email: ${email}
Phone: ${phone}
Event: ${eventNames[event]}

Please follow up with this participant.
        `;
        
        // In a real implementation, you would send this to a server
        // For now, we'll create a mailto link
        const mailtoLink = `mailto:info@myngwanallela.org?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        // Show success message
        formMessage.className = 'form-message success';
        formMessage.innerHTML = `
            <strong>Success!</strong> Thank you for enrolling, ${fullName}!<br>
            We'll contact you soon at ${email}.<br>
            <small>An email with your details has been prepared. Click <a href="${mailtoLink}" style="color: #17A2B8; text-decoration: underline;">here</a> to send it if it doesn't open automatically.</small>
        `;
        
        // Open default email client
        window.location.href = mailtoLink;
        
        // Reset form
        eventForm.reset();
        
        // Hide success message after 10 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 10000);
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const contactMessage = document.getElementById('contactMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !message) {
            contactMessage.className = 'form-message error';
            contactMessage.textContent = 'Please fill in all fields!';
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            contactMessage.className = 'form-message error';
            contactMessage.textContent = 'Please enter a valid email address!';
            return;
        }
        
        // Prepare email data
        const emailSubject = `Contact Form Message from ${name}`;
        const emailBody = `
New Contact Form Submission:

Name: ${name}
Email: ${email}

Message:
${message}
        `;
        
        // Create mailto link
        const mailtoLink = `mailto:info@myngwanallela.org?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        // Show success message
        contactMessage.className = 'form-message success';
        contactMessage.innerHTML = `
            <strong>Success!</strong> Thank you for your message, ${name}!<br>
            We'll get back to you at ${email} as soon as possible.<br>
            <small>An email with your message has been prepared. Click <a href="${mailtoLink}" style="color: #17A2B8; text-decoration: underline;">here</a> to send it if it doesn't open automatically.</small>
        `;
        
        // Open default email client
        window.location.href = mailtoLink;
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 10 seconds
        setTimeout(() => {
            contactMessage.style.display = 'none';
        }, 10000);
    });
}

// Add animation on scroll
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

// Observe all service cards, testimonial cards, and event cards
const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .event-card, .gallery-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Add year to footer dynamically
const footer = document.querySelector('.footer p');
if (footer) {
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `&copy; ${currentYear} My Ngwanallela My Legacy. Together We Rise, Together We Shine.`;
}

console.log('My Ngwanallela My Legacy website loaded successfully!');