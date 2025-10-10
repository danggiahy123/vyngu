// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 26, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 14, 26, 0.95)';
    }
});

// Add animation classes when elements come into view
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

// Contact Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };
            
            // Validate form
            if (!validateForm(data)) {
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                showNotification('Tin nhắn đã được gửi thành công! Tôi sẽ phản hồi trong vòng 24 giờ.', 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Log form data (in real implementation, send to server)
                console.log('Form submitted:', data);
                
            }, 2000);
        });
    }
});

// Form validation
function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Vui lòng nhập họ tên (ít nhất 2 ký tự)');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Vui lòng nhập email hợp lệ');
    }
    
    if (!data.subject) {
        errors.push('Vui lòng chọn chủ đề');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Vui lòng nhập nội dung tin nhắn (ít nhất 10 ký tự)');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// CV Download Functions
function downloadCV() {
    const modal = document.getElementById('cvModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCVModal() {
    const modal = document.getElementById('cvModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function downloadCVFile(format) {
    // Show loading notification
    showNotification('Đang chuẩn bị tải CV...', 'info');
    
    // Simulate download (replace with actual file URLs)
    setTimeout(() => {
        let fileName, fileUrl;
        
        if (format === 'pdf') {
            fileName = 'Do_Bao_Vy_CV.pdf';
            fileUrl = '#'; // Replace with actual PDF URL
        } else if (format === 'docx') {
            fileName = 'Do_Bao_Vy_CV.docx';
            fileUrl = '#'; // Replace with actual DOCX URL
        }
        
        // Create download link
        const link = document.createElement('a');
        link.href = fileUrl;
        link.download = fileName;
        link.click();
        
        // Show success notification
        showNotification(`CV ${format.toUpperCase()} đã được tải về thành công!`, 'success');
        
        // Close modal
        closeCVModal();
        
    }, 1500);
}

function viewCVOnline() {
    // Open CV in new tab (replace with actual CV URL)
    window.open('#', '_blank'); // Replace with actual CV URL
    
    // Show notification
    showNotification('CV đã được mở trong tab mới', 'info');
    
    // Close modal
    closeCVModal();
}

// Close CV modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('cvModal');
    if (event.target === modal) {
        closeCVModal();
    }
});
