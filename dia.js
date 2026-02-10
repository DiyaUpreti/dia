// ===== TYPEWRITER EFFECT FOR "DIYA UPRETI" =====
const text = "DIYA UPRETI";
const typewriter = document.getElementById('typewriter');
let index = 0;

function type() {
  if (index < text.length) {
    typewriter.textContent += text.charAt(index);
    index++;
    setTimeout(type, 150); // Typing speed
  }
}

// Start typewriter when page loads
window.addEventListener('load', () => {
  setTimeout(type, 500); // Delay before starting
});

// ===== SCROLL REVEAL ANIMATION =====
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 120;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
// Trigger on page load
setTimeout(reveal, 100);

// ===== IMAGE MODAL FOR FULL SCREEN VIEW =====
const heroPhoto = document.getElementById('heroPhoto');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.modal-close');

// Open modal when hero photo is clicked
if (heroPhoto) {
  heroPhoto.addEventListener('click', function() {
    modal.style.display = 'block';
    modalImg.src = this.src;
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    // Add scale-in animation
    setTimeout(() => {
      modalImg.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 10);
  });
}

// Close modal when X is clicked
if (closeModal) {
  closeModal.addEventListener('click', function() {
    closeModalFunction();
  });
}

// Close modal when clicking outside the image
if (modal) {
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModalFunction();
    }
  });
}

// Close modal function
function closeModalFunction() {
  modalImg.style.transform = 'translate(-50%, -50%) scale(0.8)';
  setTimeout(() => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
  }, 200);
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && modal && modal.style.display === 'block') {
    closeModalFunction();
  }
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Simple validation
    if (!name || !email || !subject || !message) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showMessage('Please enter a valid email address.', 'error');
      return;
    }
    
    // Create contact data object
    const contactData = {
      name: name,
      email: email,
      phone: phone,
      subject: subject,
      message: message,
      timestamp: new Date().toISOString()
    };
    
    // Store in localStorage
    let contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push(contactData);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    // Show success message
    showMessage('Thank you for your message! I will get back to you soon. ✨', 'success');
    
    // Reset form
    contactForm.reset();
    
    // Add celebration animation
    createConfetti();
    
    // Log to console
    console.log('📧 Contact form submitted:', contactData);
    console.log('📝 All contacts:', contacts);
  });
}

// Function to show form messages
function showMessage(msg, type) {
  if (!formMessage) return;
  
  formMessage.textContent = msg;
  formMessage.className = 'form-message ' + type;
  
  // Auto-hide after 6 seconds
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 6000);
}

// ===== SMOOTH SCROLL FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    
    // Only prevent default for anchor links on the same page
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      
      const target = document.querySelector(href);
      const headerOffset = 90;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.style.boxShadow = '0 8px 32px rgba(62, 55, 49, 0.15)';
    navbar.style.background = 'linear-gradient(135deg, rgba(250, 246, 240, 1), rgba(237, 228, 211, 1))';
  } else {
    navbar.style.boxShadow = '0 4px 16px rgba(62, 55, 49, 0.12)';
    navbar.style.background = 'linear-gradient(135deg, rgba(250, 246, 240, 0.98), rgba(237, 228, 211, 0.98))';
  }
  
  lastScroll = currentScroll;
});

// ===== ACHIEVEMENT CARDS STAGGERED ANIMATION =====
const achievementCards = document.querySelectorAll('.achievement-card');

achievementCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.15}s`;
});

// ===== SKILL CARDS STAGGERED ANIMATION =====
const skillCards = document.querySelectorAll('.skill-box');

skillCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
  card.style.animation = 'fadeInScale 0.6s ease forwards';
});

// ===== PROJECT CARDS STAGGERED ANIMATION =====
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.12}s`;
  card.style.animation = 'fadeInScale 0.6s ease forwards';
  card.style.opacity = '0';
});

// ===== CERT CARDS STAGGERED ANIMATION =====
const certCards = document.querySelectorAll('.cert-card');

certCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
  card.style.animation = 'fadeInScale 0.6s ease forwards';
  card.style.opacity = '0';
});

// Add fadeInScale animation via CSS injection
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.95) translateY(20px);
    }
    to {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }
`;
document.head.appendChild(style);

// ===== FORM INPUT ANIMATIONS =====
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
  // Add focus animation
  input.addEventListener('focus', function() {
    this.parentElement.style.transform = 'translateY(-2px)';
    this.parentElement.style.transition = 'transform 0.3s ease';
  });
  
  input.addEventListener('blur', function() {
    this.parentElement.style.transform = 'translateY(0)';
  });
  
  // Add typing effect
  input.addEventListener('input', function() {
    if (this.value.length > 0) {
      this.style.borderColor = 'var(--accent-copper)';
    } else {
      this.style.borderColor = 'var(--light-beige)';
    }
  });
});

// ===== PARALLAX EFFECT FOR HERO SECTION =====
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// ===== CONFETTI ANIMATION (Simple version) =====
function createConfetti() {
  const colors = ['#D4AF37', '#B87333', '#C4A77D', '#A08968'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    document.body.appendChild(confetti);
    
    const fall = confetti.animate([
      { 
        transform: `translateY(0) rotate(0deg)`,
        opacity: 1
      },
      { 
        transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 720}deg)`,
        opacity: 0
      }
    ], {
      duration: Math.random() * 3000 + 2000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    fall.onfinish = () => confetti.remove();
  }
}

// ===== INTERACTIVE HOVER EFFECTS =====

// Add glow effect to buttons on hover
const buttons = document.querySelectorAll('.resume-btn, .submit-btn, .project-btn, .cert-view, .view-cert-btn');

buttons.forEach(button => {
  button.addEventListener('mouseenter', function(e) {
    const x = e.clientX - this.getBoundingClientRect().left;
    const y = e.clientY - this.getBoundingClientRect().top;
    
    const ripple = document.createElement('span');
    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    
    this.style.position = 'relative';
    this.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  });
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log('%c✨ Welcome to Diya Upreti\'s Portfolio! ✨', 'font-size: 24px; color: #D4AF37; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);');
console.log('%c🎨 Elegant Beige & Brown Theme', 'font-size: 16px; color: #B87333; font-weight: bold;');
console.log('%cCrafted with 💜, ☕, and attention to detail', 'font-size: 14px; color: #8B7355;');
console.log('%c', 'font-size: 1px; padding: 40px 100px; background: linear-gradient(135deg, #D4AF37, #B87333); border-radius: 8px;');

// ===== UTILITY: View All Stored Contacts =====
window.viewContacts = function() {
  const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  console.log('%c📧 Contact Form Submissions', 'font-size: 18px; color: #D4AF37; font-weight: bold;');
  console.table(contacts);
  return contacts;
};

// ===== UTILITY: Clear All Contacts =====
window.clearContacts = function() {
  localStorage.removeItem('contacts');
  console.log('%c✅ All contacts cleared!', 'font-size: 16px; color: #B87333; font-weight: bold;');
};

// ===== UTILITY: Download Contacts as JSON =====
window.downloadContacts = function() {
  const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(contacts, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "contacts.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  console.log('%c📥 Contacts downloaded!', 'font-size: 16px; color: #A08968; font-weight: bold;');
};

// Add info message about utilities
console.log('%c💡 Available Utility Functions:', 'font-size: 16px; color: #C4A77D; font-weight: bold;');
console.log('%c  • viewContacts() - View all contact submissions', 'color: #8B7355;');
console.log('%c  • clearContacts() - Clear all stored contacts', 'color: #8B7355;');
console.log('%c  • downloadContacts() - Download contacts as JSON', 'color: #8B7355;');

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.6s ease';
    document.body.style.opacity = '1';
  }, 100);
});

// ===== EASTER EGG: Click logo 5 times =====
let logoClickCount = 0;
const logo = document.querySelector('.logo');

if (logo) {
  logo.addEventListener('click', () => {
    logoClickCount++;
    
    if (logoClickCount === 5) {
      console.log('%c🎉 Easter Egg Activated!', 'font-size: 20px; color: #D4AF37; font-weight: bold;');
      createConfetti();
      logoClickCount = 0;
      
      // Briefly change logo color
      logo.style.color = '#D4AF37';
      setTimeout(() => {
        logo.style.color = '';
      }, 2000);
    }
  });
}

// ===== SMOOTH PAGE TRANSITIONS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function() {
    // Add subtle click feedback
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);
  });
});

// ===== PERFORMANCE: Lazy Load Images =====
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      observer.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));