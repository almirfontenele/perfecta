document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenuPanel = document.getElementById('mobile-menu-panel');
    const menuIcon = menuToggle.querySelector('.menu-icon');
    const closeIcon = menuToggle.querySelector('.close-icon');
    const contactForm = document.getElementById('contact-form');
    const navLinks = document.querySelectorAll('#mobile-menu-panel a');

    /**
     * Mobile Menu Toggle Logic
     */
    const toggleMenu = () => {
        const isOpen = !mobileMenuPanel.classList.contains('hidden');
        
        if (isOpen) {
            mobileMenuPanel.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scroll
        } else {
            mobileMenuPanel.classList.remove('hidden');
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent scroll when menu is open
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenuPanel.classList.contains('hidden')) {
                toggleMenu();
            }
        });
    });

    // Close menu on resize if screen becomes large
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && !mobileMenuPanel.classList.contains('hidden')) {
            toggleMenu();
        }
    });

    /**
     * Contact Form Handling
     */
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Basic Validation (already handled by HTML5 required, but good to have)
        if (!formData.name || !formData.email || !formData.message) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }

        // Button state change
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            // Real API call to our backend
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();

            if (response.ok) {
                console.log('Form Data Submitted:', formData);
                alert(result.message || 'Mensagem enviada com sucesso! Entraremos em contato em breve.');
                contactForm.reset();
            } else {
                throw new Error(result.error || 'Erro ao enviar mensagem');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Ocorreu um erro ao enviar sua mensagem: ' + error.message);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });

    /**
     * Smooth Scroll for all anchor links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * Scroll Animation for Navbar
     */
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '0';
            nav.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            nav.style.padding = '0.5rem 0';
            nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });
});
