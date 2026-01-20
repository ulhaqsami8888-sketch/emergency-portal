// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            this.innerHTML = mainNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.main-nav') && !event.target.closest('#mobileMenuToggle')) {
            mainNav.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
    
    // Emergency floating button toggle
    const floatBtn = document.querySelector('.float-btn');
    const floatMenu = document.querySelector('.float-menu');
    
    if (floatBtn && floatMenu) {
        floatBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            floatMenu.classList.toggle('show');
        });
        
        // Close float menu when clicking outside
        document.addEventListener('click', function() {
            floatMenu.classList.remove('show');
        });
        
        // Prevent closing when clicking inside menu
        floatMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or external link
            if (href === '#' || href.includes('http') || href.includes('.html')) {
                return;
            }
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    if (mobileMenuToggle) {
                        mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            }
        });
    });
    
    // Emergency call button simulation
    document.querySelectorAll('.card-btn, .emergency-call-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const buttonText = this.textContent.trim();
            let emergencyNumber = '';
            
            if (buttonText.includes('108')) emergencyNumber = '108';
            else if (buttonText.includes('101')) emergencyNumber = '101';
            else if (buttonText.includes('100')) emergencyNumber = '100';
            else if (buttonText.includes('112')) emergencyNumber = '112';
            else emergencyNumber = '911';
            
            // Show confirmation dialog
            const confirmCall = confirm(`This is a simulation. In a real website, this would call emergency number ${emergencyNumber}.\n\nClick OK to continue.`);
            
            if (confirmCall) {
                // Simulate call with visual feedback
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-phone"></i> Calling...';
                this.style.backgroundColor = '#28a745';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.backgroundColor = '';
                    alert(`In a real emergency, calling ${emergencyNumber} would connect you to emergency services. Please dial the actual number if you have a real emergency.`);
                }, 1500);
            }
        });
    });
    
    // Active nav link highlighting based on scroll
    function highlightNavOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Only run on homepage
    if (document.body.contains(document.getElementById('homePage'))) {
        window.addEventListener('scroll', highlightNavOnScroll);
    }
    
    // Current year for copyright
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Service page scroll animations
    if (window.location.pathname.includes('services')) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.service-detail-section, .additional-card, .tip-card').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Form validation for contact forms (if added later)
    const contactForms = document.querySelectorAll('form');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--danger)';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Thank you for your message. In a real website, this would be sent to our team.');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    form.reset();
                }, 1500);
            } else {
                alert('Please fill in all required fields.');
            }
        });
    });
});