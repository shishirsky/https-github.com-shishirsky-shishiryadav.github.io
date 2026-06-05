// ========================= //
// HAMBURGER MENU TOGGLE     //
// ========================= //

const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });
}

// ========================= //
// CONTACT FORM SUBMIT       //
// ========================= //

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = '✅ Message Sent!';
            contactForm.reset();
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// ========================= //
// NAVBAR SCROLL SHADOW      //
// ========================= //

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 10) {
            navbar.style.boxShadow = '0 4px 20px rgba(79,70,229,0.14)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(79,70,229,0.08)';
        }
    }
});