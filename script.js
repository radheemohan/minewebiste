// Scroll to section smoothly
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Download CV functionality
function downloadCV() {
    const cvContent = `
ANIKET MISHRA
Janakpur, Nepal | Phone: +977 9863481764

PROFESSIONAL PROFILE
Final year Electronics Engineering student specializing in Communication Systems. Passionate about wireless communications, IoT solutions, and embedded systems design with practical hands-on project experience.

EDUCATION
Bachelor of Engineering - Electrical & Electronics Engineering
Specialization: Communication Systems
Strong foundation in signal processing, embedded systems, network planning, and communication technologies.

SKILLS & EXPERTISE

EXPERT LEVEL
• Circuit Simulation (Proteus)
• Digital Electronics  
• C Programming
• Arduino Development

PROFICIENT
• Embedded Systems
• PCB Design (KiCad)
• Signal Processing
• C++
• MATLAB
• Network Configuration

FAMILIAR WITH
• Python
• Web Development (HTML/CSS/JS)
• IoT Systems
• GIS Tools
• ESP Microcontrollers
• Cisco Packet Tracer
• Image Processing

TOOLS & SOFTWARE
Simulation & Design: Proteus, KiCad, DIALux, MATLAB
Networking: Cisco Packet Tracer, TCP/IP
Geospatial: QGIS, ArcGIS
Other: MS Office, Git, Linux

PROJECTS

1. Network Planning & Dynamic Spectrum Allocation (2026-Present)
   Current final year project focusing on dynamic spectrum allocation algorithms for wireless communication. Research on network optimization and cognitive radio systems for 5G networks.

2. Energy Monitoring and Control System (2025)
   Real-time system to track power consumption from solar and grid sources with microcontroller-based control logic for efficient energy management.

3. LASER Audio Transmitter & Receiver (2024-2025)
   Analog circuits for transmitting and receiving audio via laser beam. Signal conditioning and modulation/demodulation implementation.

4. Variable DC Voltage Supply System (2023-2024)
   Regulated power supply with adjustable voltage output. Implemented transformer, rectifier, filter, and regulator stages.

5. Automatic Door Lock System (3rd Semester)
   Digital logic-based PIN security system using combinational and sequential circuits.

6. Face & Edge Detection in MATLAB (4th Semester)
   Image processing algorithms including Sobel edge detection and Viola-Jones face detection.

AREAS OF INTEREST
• Wireless Communications & 5G/6G Networks
• IoT & Smart Systems
• Power Systems & Renewable Energy
• Embedded Systems & Microcontroller Design

---
Generated: ${new Date().toLocaleDateString()}
    `.trim();

    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aniket_Mishra_CV.txt';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address', 'error');
                return;
            }
            
            // Create mailto link (fallback method for static site)
            const mailtoLink = `mailto:aniket@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`;
            
            // Show success message
            showMessage('Thank you for your message! Opening email client...', 'success');
            
            // Clear form
            contactForm.reset();
            
            // Open mailto after delay
            setTimeout(() => {
                window.location.href = mailtoLink;
            }, 1000);
        });
    }
    
    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.borderBottom = 'none';
            if (link.getAttribute('href') === '#' + current) {
                link.style.borderBottom = '2px solid #3498db';
            }
        });
    });

    // Animation on page load
    const cards = document.querySelectorAll('.skill-badge, .project-card, .interest-item, .tool-item');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 80);
    });
});

// Show message function
function showMessage(text, type) {
    let messageDiv = document.querySelector('.form-message');
    
    if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.className = 'form-message';
        const form = document.getElementById('contactForm');
        form.parentNode.insertBefore(messageDiv, form);
    }
    
    messageDiv.textContent = text;
    messageDiv.className = `form-message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

