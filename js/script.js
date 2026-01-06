// Mobile Menu Toggle
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 70,
            behavior: 'smooth'
        });
        
        // Close mobile menu after click
        document.querySelector('nav ul').classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const nav = document.querySelector('nav ul');
    const menuButton = document.querySelector('.mobile-menu');
    
    if (!nav.contains(e.target) && !menuButton.contains(e.target) && nav.classList.contains('active')) {
        nav.classList.remove('active');
    }
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'var(--primary)';
    } else {
        header.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
    }
});

// Video Controls
document.addEventListener('DOMContentLoaded', function() {
    const video = document.querySelector('.video-container video');
    if (video) {
        video.play().catch(function(error) {
            console.log("Autoplay no permitido, mostrando controles");
            video.controls = true;
        });
    }
});

// FORMULARIO FORMSPREE - COMPLETAMENTE ACTUALIZADO
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessages = document.getElementById('form-messages');
    const submitBtn = document.getElementById('submit');
    
    if (contactForm) {
        // Función para mostrar mensajes
        function showMessage(type, text) {
            formMessages.innerHTML = `
                <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                    ${text}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            
            // Scroll al mensaje
            formMessages.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Auto cerrar después de 5 segundos
            setTimeout(() => {
                const alert = document.querySelector('.alert');
                if (alert) alert.remove();
            }, 5000);
        }
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Deshabilitar botón y mostrar estado de carga
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Enviando...';
            
            try {
                // Recopilar datos del formulario
                const formData = new FormData(contactForm);
                
                // Enviar datos a Formspree
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Éxito
                    showMessage('success', '✅ ¡Mensaje enviado con éxito! Te responderemos en breve.');
                    contactForm.reset();
                } else {
                    // Error de Formspree
                    const data = await response.json();
                    if (data.errors) {
                        showMessage('danger', `❌ Error: ${data.errors.map(err => err.message).join(', ')}`);
                    } else {
                        showMessage('danger', '❌ Hubo un problema al enviar el mensaje. Por favor, inténtalo de nuevo.');
                    }
                }
            } catch (error) {
                // Error de red o del navegador
                console.error('Error:', error);
                showMessage('danger', '❌ Error de conexión. Por favor, verifica tu conexión a internet e inténtalo de nuevo.');
            } finally {
                // Restaurar botón
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Enviar Consulta';
            }
        });
        
        // Validación en tiempo real
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.classList.add('is-invalid');
                } else {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            });
            
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            });
        });
    }
});
// Lightbox para galería de imágenes
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption-text');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    const images = Array.from(galleryItems);
    
    // Abrir lightbox
    galleryItems.forEach((img, index) => {
        img.addEventListener('click', function(e) {
            e.preventDefault();
            currentIndex = index;
            updateLightbox();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevenir scroll
        });
    });
    
    // Cerrar lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Navegación
    lightboxPrev.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightbox();
    });
    
    lightboxNext.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightbox();
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                currentIndex = (currentIndex - 1 + images.length) % images.length;
                updateLightbox();
                break;
            case 'ArrowRight':
                currentIndex = (currentIndex + 1) % images.length;
                updateLightbox();
                break;
        }
    });
    
    // Función para actualizar lightbox
    function updateLightbox() {
        const currentImg = images[currentIndex];
        lightboxImg.src = currentImg.dataset.full || currentImg.src;
        lightboxCaption.textContent = currentImg.alt;
        lightboxCounter.textContent = `${currentIndex + 1} / ${images.length}`;
        
        // Preload imágenes adyacentes para mejor experiencia
        preloadAdjacentImages();
    }
    
    // Función para preload imágenes
    function preloadAdjacentImages() {
        const preloadIndices = [
            (currentIndex - 1 + images.length) % images.length,
            (currentIndex + 1) % images.length
        ];
        
        preloadIndices.forEach(index => {
            const img = new Image();
            img.src = images[index].dataset.full || images[index].src;
        });
    }
    
    // Función para cerrar lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Quitar el foco de los botones de navegación
        lightboxPrev.blur();
        lightboxNext.blur();
    }
    
    // Smooth zoom effect al abrir
    function openLightbox(index) {
        currentIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
});