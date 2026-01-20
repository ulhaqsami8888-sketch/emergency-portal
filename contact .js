// Contact Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all contact page functionality
    
    // Contact Form Validation and Submission
    const contactForm = document.getElementById('contactForm');
    const emergencyCheck = document.getElementById('emergencyCheck');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                // Show loading state
                const submitBtn = contactForm.querySelector('.submit-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission with timeout
                setTimeout(() => {
                    // Reset form
                    contactForm.reset();
                    
                    // Show success message
                    formSuccess.classList.add('show');
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formSuccess.classList.remove('show');
                    }, 5000);
                    
                    // Scroll to success message
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    
                    // Log form data (in real app, this would be sent to server)
                    const formData = new FormData(contactForm);
                    const formObject = Object.fromEntries(formData.entries());
                    console.log('Form submitted:', formObject);
                    
                }, 1500);
            }
        });
        
        // Real-time validation
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
        
        // Emergency checkbox validation
        if (emergencyCheck) {
            emergencyCheck.addEventListener('change', function() {
                clearError(this);
            });
        }
    }
    
    // Form validation functions
    function validateContactForm() {
        let isValid = true;
        
        // Validate each required field
        const requiredFields = contactForm.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });
        
        // Validate emergency checkbox
        if (emergencyCheck && !emergencyCheck.checked) {
            showError(emergencyCheck, 'You must confirm this is not an emergency');
            isValid = false;
        }
        
        // Validate email format
        const emailField = document.getElementById('email');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                showError(emailField, 'Please enter a valid email address');
                isValid = false;
            }
        }
        
        // Validate phone format if provided
        const phoneField = document.getElementById('phone');
        if (phoneField && phoneField.value.trim() !== '') {
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(phoneField.value.replace(/\s/g, ''))) {
                showError(phoneField, 'Please enter a valid phone number');
                isValid = false;
            }
        }
        
        return isValid;
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const fieldId = field.id;
        let isValid = true;
        let errorMessage = '';
        
        // Skip validation for non-required fields if empty
        if (!field.hasAttribute('required') && value === '') {
            clearError(field);
            return true;
        }
        
        // Check if field is empty
        if (field.hasAttribute('required') && value === '') {
            errorMessage = 'This field is required';
            isValid = false;
        }
        // Special validation for email
        else if (field.type === 'email' && value !== '') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
        }
        // Special validation for phone
        else if (field.id === 'phone' && value !== '') {
            const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                errorMessage = 'Please enter a valid phone number';
                isValid = false;
            }
        }
        // Special validation for message length
        else if (field.id === 'message' && value.length < 10) {
            errorMessage = 'Please provide more details (minimum 10 characters)';
            isValid = false;
        }
        
        if (!isValid) {
            showError(field, errorMessage);
        } else {
            clearError(field);
        }
        
        return isValid;
    }
    
    function showError(field, message) {
        // Remove any existing error class
        field.classList.remove('error');
        field.classList.add('error');
        
        // Find or create error message element
        let errorElement = field.parentElement.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentElement.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    function clearError(field) {
        field.classList.remove('error');
        
        const errorElement = field.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    }
    
    // Regional Tabs Functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
                
                // Log tab change for analytics (in real app)
                console.log(`Switched to ${tabId} region tab`);
            });
        });
    }
    
    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', function() {
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
                
                // Log FAQ interaction (in real app)
                const faqTitle = this.querySelector('h3').textContent;
                console.log(`FAQ toggled: ${faqTitle.substring(0, 50)}...`);
            });
        });
        
        // Open first FAQ item by default
        if (faqItems.length > 0) {
            faqItems[0].classList.add('active');
        }
    }
    
    // Emergency Contact Button Actions
    const callButtons = document.querySelectorAll('.call-btn');
    const infoButtons = document.querySelectorAll('.info-btn');
    
    // Call button functionality
    callButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            let emergencyNumber = '';
            
            if (buttonText.includes('108')) emergencyNumber = '108';
            else if (buttonText.includes('101')) emergencyNumber = '101';
            else if (buttonText.includes('100')) emergencyNumber = '100';
            else emergencyNumber = '112';
            
            // Show call simulation
            simulateEmergencyCall(emergencyNumber, this);
        });
    });
    
    // Info button functionality
    infoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.emergency-contact-card');
            const serviceTitle = card.querySelector('.contact-card-title').textContent;
            
            // Show service information modal (simulated)
            showServiceInfo(serviceTitle, card);
        });
    });
    
    // Function to simulate emergency call
    function simulateEmergencyCall(number, button) {
        // Store original button state
        const originalText = button.innerHTML;
        const originalBg = button.style.backgroundColor;
        
        // Show calling state
        button.innerHTML = `<i class="fas fa-phone"></i> Calling ${number}...`;
        button.style.backgroundColor = '#28a745';
        
        // Create call simulation overlay
        const callOverlay = document.createElement('div');
        callOverlay.className = 'call-overlay';
        callOverlay.innerHTML = `
            <div class="call-simulation">
                <div class="call-header">
                    <i class="fas fa-phone-alt"></i>
                    <h3>Emergency Call Simulation</h3>
                </div>
                <div class="call-body">
                    <p>Calling: <strong>${number}</strong></p>
                    <p>This is a simulation. In a real emergency, this would connect you to emergency services.</p>
                    <div class="call-timer">00:05</div>
                </div>
                <div class="call-actions">
                    <button class="end-call-btn">End Call</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(callOverlay);
        
        // Add styles for overlay
        const style = document.createElement('style');
        style.textContent = `
            .call-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .call-simulation {
                background-color: var(--white);
                border-radius: var(--border-radius);
                width: 90%;
                max-width: 400px;
                overflow: hidden;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
            }
            
            .call-header {
                background-color: var(--primary-color);
                color: var(--white);
                padding: 20px;
                text-align: center;
            }
            
            .call-header i {
                font-size: 2.5rem;
                margin-bottom: 10px;
            }
            
            .call-body {
                padding: 30px;
                text-align: center;
            }
            
            .call-body p {
                margin-bottom: 15px;
                color: var(--dark-color);
            }
            
            .call-timer {
                font-size: 2.5rem;
                font-weight: 700;
                color: var(--primary-color);
                margin: 20px 0;
                font-family: monospace;
            }
            
            .call-actions {
                padding: 20px;
                text-align: center;
            }
            
            .end-call-btn {
                background-color: var(--danger);
                color: var(--white);
                border: none;
                padding: 12px 40px;
                border-radius: var(--border-radius);
                font-weight: 600;
                font-size: 1.1rem;
                cursor: pointer;
                transition: var(--transition);
            }
            
            .end-call-btn:hover {
                background-color: #bd2130;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        
        document.head.appendChild(style);
        
        // Timer simulation
        let seconds = 5;
        const timerElement = callOverlay.querySelector('.call-timer');
        const timer = setInterval(() => {
            seconds--;
            timerElement.textContent = `00:0${seconds}`;
            
            if (seconds <= 0) {
                clearInterval(timer);
                endCallSimulation();
            }
        }, 1000);
        
        // End call button
        const endCallBtn = callOverlay.querySelector('.end-call-btn');
        endCallBtn.addEventListener('click', endCallSimulation);
        
        // Function to end call simulation
        function endCallSimulation() {
            clearInterval(timer);
            
            // Remove overlay
            document.body.removeChild(callOverlay);
            document.head.removeChild(style);
            
            // Reset button
            button.innerHTML = originalText;
            button.style.backgroundColor = originalBg;
            
            // Show completion message
            setTimeout(() => {
                alert(`Call simulation complete. In a real emergency, calling ${number} would connect you to emergency services.\n\nRemember: Only call emergency numbers for genuine emergencies.`);
            }, 300);
        }
        
        // Auto-end after 6 seconds
        setTimeout(() => {
            if (document.body.contains(callOverlay)) {
                endCallSimulation();
            }
        }, 6000);
    }
    
    // Function to show service information
    function showServiceInfo(serviceTitle, card) {
        const serviceDesc = card.querySelector('.contact-card-desc').textContent;
        const numbers = Array.from(card.querySelectorAll('.number-value')).map(el => el.textContent).join(', ');
        
        // Create info modal
        const infoModal = document.createElement('div');
        infoModal.className = 'info-modal-overlay';
        infoModal.innerHTML = `
            <div class="info-modal">
                <div class="modal-header">
                    <h3>${serviceTitle} - Service Details</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="service-detail-item">
                        <h4>Service Description</h4>
                        <p>${serviceDesc}</p>
                    </div>
                    
                    <div class="service-detail-item">
                        <h4>Emergency Numbers</h4>
                        <p><strong>Primary:</strong> ${numbers.split(', ')[0]}</p>
                        ${numbers.split(', ').slice(1).map(num => `<p><strong>Backup:</strong> ${num}</p>`).join('')}
                    </div>
                    
                    <div class="service-detail-item">
                        <h4>When to Use This Service</h4>
                        <ul>
                            ${serviceTitle.includes('Medical') ? 
                                `<li>Serious injuries or accidents</li>
                                 <li>Heart attacks, strokes, or breathing difficulties</li>
                                 <li>Unconsciousness or severe bleeding</li>` :
                              serviceTitle.includes('Fire') ?
                                `<li>Building or vehicle fires</li>
                                 <li>Gas leaks or chemical spills</li>
                                 <li>People trapped in buildings or vehicles</li>` :
                                `<li>Crimes in progress</li>
                                 <li>Serious traffic accidents</li>
                                 <li>Immediate threats to personal safety</li>`
                            }
                        </ul>
                    </div>
                    
                    <div class="service-detail-item">
                        <h4>Response Time</h4>
                        <p>Average response time: <strong>${serviceTitle.includes('Medical') ? '8-12 minutes' : serviceTitle.includes('Fire') ? '5-10 minutes' : '7-15 minutes'}</strong> in urban areas</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="modal-close-btn">Close</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(infoModal);
        
        // Add modal styles
        const modalStyle = document.createElement('style');
        modalStyle.textContent = `
            .info-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
                padding: 20px;
            }
            
            .info-modal {
                background-color: var(--white);
                border-radius: var(--border-radius);
                width: 100%;
                max-width: 500px;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                background-color: var(--secondary-color);
                color: var(--white);
            }
            
            .modal-header h3 {
                margin: 0;
                font-size: 1.3rem;
            }
            
            .close-modal {
                background: none;
                border: none;
                color: var(--white);
                font-size: 1.8rem;
                cursor: pointer;
                line-height: 1;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-body {
                padding: 25px;
            }
            
            .service-detail-item {
                margin-bottom: 25px;
            }
            
            .service-detail-item:last-child {
                margin-bottom: 0;
            }
            
            .service-detail-item h4 {
                font-size: 1.1rem;
                color: var(--secondary-color);
                margin-bottom: 10px;
                padding-bottom: 8px;
                border-bottom: 1px solid #eee;
            }
            
            .service-detail-item p {
                color: var(--gray-color);
                margin-bottom: 8px;
                line-height: 1.6;
            }
            
            .service-detail-item ul {
                padding-left: 20px;
                color: var(--gray-color);
            }
            
            .service-detail-item li {
                margin-bottom: 8px;
                line-height: 1.5;
            }
            
            .modal-footer {
                padding: 20px;
                text-align: right;
                border-top: 1px solid #eee;
            }
            
            .modal-close-btn {
                background-color: var(--gray-color);
                color: var(--white);
                border: none;
                padding: 10px 25px;
                border-radius: var(--border-radius);
                font-weight: 600;
                cursor: pointer;
                transition: var(--transition);
            }
            
            .modal-close-btn:hover {
                background-color: #5a6268;
            }
        `;
        
        document.head.appendChild(modalStyle);
        
        // Close modal functionality
        const closeModal = () => {
            document.body.removeChild(infoModal);
            document.head.removeChild(modalStyle);
        };
        
        infoModal.querySelector('.close-modal').addEventListener('click', closeModal);
        infoModal.querySelector('.modal-close-btn').addEventListener('click', closeModal);
        
        // Close when clicking outside modal
        infoModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
    
    // Smooth scroll to contact form when clicking contact form link
    const contactFormLinks = document.querySelectorAll('a[href="#contact-form"]');
    contactFormLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const formSection = document.querySelector('.contact-form-section');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Update current year in footer
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Add animation to contact cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe contact cards and FAQ items
    document.querySelectorAll('.emergency-contact-card, .faq-item, .regional-tabs').forEach(el => {
        observer.observe(el);
    });
});

// Add to the existing script.js file, at the end of DOMContentLoaded function:

// Contact page specific initialization
if (window.location.pathname.includes('contact')) {
    // Initialize contact page specific features
    console.log('Contact page loaded');
    
    // Highlight contact link in navigation
    const contactLinks = document.querySelectorAll('.nav-link[href*="contact"]');
    contactLinks.forEach(link => {
        link.classList.add('active');
        
        // Remove active class from other links
        document.querySelectorAll('.nav-link:not([href*="contact"])').forEach(otherLink => {
            otherLink.classList.remove('active');
        });
    });
}