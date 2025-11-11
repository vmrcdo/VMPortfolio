// Smooth scroll animation for page load
document.addEventListener('DOMContentLoaded', function() {
    // Profile picture upload functionality
    const uploadInput = document.getElementById('uploadProfile');
    const profileImage = document.getElementById('profileImage');
    const profilePicture = document.querySelector('.profile-picture');
    const uploadSection = document.getElementById('uploadSection');
    const removePhotoBtn = document.getElementById('removePhotoBtn');
    const defaultImage = 'profile.jpg';

    // Function to toggle buttons
    function toggleButtons(hasCustomPhoto) {
        if (hasCustomPhoto) {
            uploadSection.style.display = 'none';
            removePhotoBtn.style.display = 'inline-flex';
        } else {
            uploadSection.style.display = 'block';
            removePhotoBtn.style.display = 'none';
        }
    }

    if (uploadInput && profileImage) {
        // Upload photo
        uploadInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    profileImage.src = event.target.result;
                    
                    // Add animation effect
                    profilePicture.style.animation = 'none';
                    setTimeout(() => {
                        profilePicture.style.animation = 'zoomIn 0.5s ease';
                    }, 10);
                    
                    // Store in localStorage
                    localStorage.setItem('profilePicture', event.target.result);
                    localStorage.setItem('hasCustomPhoto', 'true');
                    
                    // Toggle buttons
                    toggleButtons(true);
                };
                reader.readAsDataURL(file);
            }
        });

        // Remove photo functionality
        if (removePhotoBtn) {
            removePhotoBtn.addEventListener('click', function() {
                // Reset to default image
                profileImage.src = defaultImage;
                
                // Add animation effect
                profilePicture.style.animation = 'none';
                setTimeout(() => {
                    profilePicture.style.animation = 'fadeIn 0.5s ease';
                }, 10);
                
                // Clear localStorage
                localStorage.removeItem('profilePicture');
                localStorage.removeItem('hasCustomPhoto');
                
                // Toggle buttons
                toggleButtons(false);
                
                // Reset file input
                uploadInput.value = '';
            });
        }

        // Load saved profile picture from localStorage
        const savedProfile = localStorage.getItem('profilePicture');
        const hasCustomPhoto = localStorage.getItem('hasCustomPhoto') === 'true';
        
        if (savedProfile && hasCustomPhoto) {
            profileImage.src = savedProfile;
            toggleButtons(true);
        } else {
            toggleButtons(false);
        }

        // Click on profile picture to upload (only if no custom photo)
        profilePicture.addEventListener('click', function() {
            if (!hasCustomPhoto || !localStorage.getItem('hasCustomPhoto')) {
                uploadInput.click();
            }
        });
    }

    // Add animation class to elements
    const sections = document.querySelectorAll('.section');
    const infoItems = document.querySelectorAll('.info-item');
    const educationItems = document.querySelectorAll('.education-item');

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Add hover effect sound (optional - can be enabled with audio files)
    infoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Certificate image modal functionality
    const certificateImageContainer = document.querySelector('.certificate-image-container');
    if (certificateImageContainer) {
        certificateImageContainer.addEventListener('click', function() {
            const imgSrc = this.querySelector('.certificate-image').src;
            
            // Create modal
            const modal = document.createElement('div');
            modal.className = 'certificate-modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="modal-close">&times;</span>
                    <img src="${imgSrc}" alt="Certificate Full View" class="modal-image">
                    <div class="modal-controls">
                        <button class="modal-btn download-btn">
                            <i class="fas fa-download"></i> Download
                        </button>
                    </div>
                </div>
            `;
            
            // Add modal styles
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            `;
            
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';
            
            // Close modal functionality
            const closeModal = () => {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                }, 300);
            };
            
            modal.querySelector('.modal-close').addEventListener('click', closeModal);
            modal.addEventListener('click', function(e) {
                if (e.target === modal) closeModal();
            });
            
            // Download functionality
            modal.querySelector('.download-btn').addEventListener('click', function() {
                const link = document.createElement('a');
                link.href = imgSrc;
                link.download = 'Veronica_Certificate.jfif';
                link.click();
            });
            
            // Add modal CSS animations
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
                .modal-content {
                    position: relative;
                    max-width: 95%;
                    max-height: 95%;
                    animation: zoomIn 0.3s ease;
                }
                @keyframes zoomIn {
                    from { transform: scale(0.5); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .modal-image {
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 10px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                }
                .modal-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    font-size: 40px;
                    color: white;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                }
                .modal-close:hover {
                    transform: rotate(90deg);
                }
                .modal-controls {
                    display: flex;
                    justify-content: center;
                    margin-top: 20px;
                    gap: 15px;
                }
                .modal-btn {
                    background: linear-gradient(135deg, #2C5F8D, #4A90C8);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .modal-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 10px 25px rgba(44, 95, 141, 0.4);
                }
            `;
            document.head.appendChild(style);
        });
    }

    // Certificate cards animation
    const certificateCards = document.querySelectorAll('.certificate-card');
    certificateCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        
        card.addEventListener('click', function() {
            // Add a click animation
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'fadeInUp 0.5s ease-out';
            }, 10);
        });
    });

    // Education item click interaction
    educationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            educationItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Add a subtle animation
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'fadeInUp 0.5s ease-out';
            }, 10);
        });
    });

    // Dynamic age calculator (optional enhancement)
    function calculateAge(birthDate) {
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        return age;
    }

    // Update age dynamically (if needed)
    const ageElement = document.querySelector('.info-item:nth-child(2) .info-value');
    if (ageElement) {
        const currentAge = calculateAge('2003-08-01');
        ageElement.textContent = `${currentAge} years old`;
    }

    // Add typing effect to name (optional)
    const nameElement = document.querySelector('.name');
    const nameText = nameElement.textContent;
    nameElement.textContent = '';
    
    let charIndex = 0;
    function typeWriter() {
        if (charIndex < nameText.length) {
            nameElement.textContent += nameText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);

    // Add parallax effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        const scrolled = window.pageYOffset;
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    });

    // Print functionality (optional)
    function printResume() {
        window.print();
    }

    // Add print button dynamically (optional)
    const createPrintButton = () => {
        const printBtn = document.createElement('button');
        printBtn.innerHTML = '<i class="fas fa-print"></i> Print Resume';
        printBtn.className = 'print-btn';
        printBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #2C5F8D, #4A90C8);
            color: white;
            border: none;
            padding: 15px 25px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 10px 30px rgba(44, 95, 141, 0.3);
            transition: all 0.3s ease;
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        printBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 40px rgba(44, 95, 141, 0.4)';
        });
        
        printBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(44, 95, 141, 0.3)';
        });
        
        printBtn.addEventListener('click', printResume);
        document.body.appendChild(printBtn);
    };

    // Uncomment to add print button
    // createPrintButton();

    // Add smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.transition = 'opacity 0.8s ease-in';
        container.style.opacity = '1';
    }, 100);

    // Console message for developers
    console.log('%c👋 Welcome to Veronica\'s Resume!', 'color: #A78BFA; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #FFC0CB; font-size: 14px;');
    console.log('%cColor Scheme: Lavender, Blush Pink & Mint Green', 'color: #A7F3D0; font-size: 14px;');

    // Certificate Modal Functionality
    const modal = document.getElementById('certificateModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeModal = document.querySelector('.modal-close');
    const certificateImages = document.querySelectorAll('.certificate-image-wrapper');

    // Open modal when clicking on certificate
    certificateImages.forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            const img = this.querySelector('.certificate-img');
            const title = this.parentElement.querySelector('.certificate-info h3').textContent;
            const description = this.parentElement.querySelector('.certificate-description').textContent;
            
            modal.style.display = 'block';
            modalImg.src = img.src;
            modalCaption.innerHTML = `<strong>${title}</strong><br>${description}`;
            
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal when clicking X
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside the image
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
});
