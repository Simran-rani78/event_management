document.addEventListener('DOMContentLoaded', function () {
    var hamburger = document.querySelector('.hamburger');
    var navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        if (navLinks) {
            hamburger.addEventListener('click', function () {
                navLinks.classList.toggle('active');
                if (navLinks.classList.contains('active')) {
                    hamburger.textContent = '✕';
                } else {
                    hamburger.textContent = '☰';
                }
            });
        }
    }
    var changeBgBtn = document.getElementById('changeBgBtn');
    if (changeBgBtn) {
        changeBgBtn.addEventListener('click', function () {
            document.body.style.backgroundColor = 'lightblue';
            alert('Background color changed to lightblue');
        });
    }
    var eventTypeData = document.getElementById('eventType');
    if (eventTypeData) {
        eventTypeData.addEventListener('change', function () {
            var selectedValue = eventTypeData.value;
            if (selectedValue === 'wedding') {
                alert('Great choice! Weddings are our specialty.');
            }
        });
    }
    var budgetData = document.getElementById('budget');
    if (budgetData) {
        budgetData.addEventListener('change', function () {
            var selectedBudget = budgetData.value;
        });
    }
    var bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (event) {
            var isValid = validateBookingForm();
            if (isValid === false) {
                event.preventDefault();
            } else {
                alert('Form submitted successfully!');
            }
        });
    }
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            var isValid = validateContactForm();
            if (isValid === false) {
                event.preventDefault();
            } else {
                alert('Message sent successfully!');
            }
        });
    }
    window.addEventListener('scroll', function () {
        var header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            } else {
                header.style.backgroundColor = 'var(--white)';
            }
        }
    });
});
function validateBookingForm() {
    var fullNameInput = document.getElementById('fullName');
    var fullName = fullNameInput.value;
    var emailInput = document.getElementById('email');
    var email = emailInput.value;
    var phoneInput = document.getElementById('phone');
    var phone = phoneInput.value;
    var eventTypeInput = document.getElementById('eventType');
    var eventType = eventTypeInput.value;
    if (fullName === '') {
        alert('Please enter your full name.');
        return false;
    }
    if (email.indexOf('@') === -1) {
        alert('Please enter a valid email address.');
        return false;
    }
    if (phone.length < 10) {
        alert('Please enter a valid phone number (min 10 digits).');
        return false;
    }
    if (eventType === '') {
        alert('Please select an event type.');
        return false;
    }
    return true;
}
function validateContactForm() {
    var nameInput = document.getElementById('contactName');
    var name = nameInput.value;
    var emailInput = document.getElementById('contactEmail');
    var email = emailInput.value;
    var subjectInput = document.getElementById('subject');
    var subject = subjectInput.value;
    var messageInput = document.getElementById('contactMessage');
    var message = messageInput.value;
    if (name === '') {
        alert('Please enter your name.');
        return false;
    }
    if (email.indexOf('@') === -1) {
        alert('Please enter a valid email address.');
        return false;
    }
    if (subject === '') {
        alert('Please enter a subject.');
        return false;
    }
    if (message === '') {
        alert('Please enter your message.');
        return false;
    }
    return true;
}
