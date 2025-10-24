// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Get all download buttons
    const downloadButtons = document.querySelectorAll('.download-btn');

    // Add click event listeners to all download buttons
    downloadButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modelName = button.getAttribute('data-model');
            handleDownload(modelName);
        });
    });

    // Add hover effects
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});

// Handle download (placeholder functionality)
function handleDownload(modelName) {
    // Create a modal dialog using Electron's dialog
    const message = `Download for ${modelName} - Coming soon!\n\nThis is a demo version. Full download functionality will be implemented in the production release.\n\nThe download will include:\n" Model weights\n" Configuration files\n" Usage instructions\n" Quantization options`;

    // Show alert (in production, this would trigger actual download)
    showNotification('Download Request', message);
}

// Show notification
function showNotification(title, message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(to right, rgba(168, 85, 247, 0.95), rgba(236, 72, 153, 0.95));
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(168, 85, 247, 0.5);
        z-index: 10000;
        max-width: 400px;
        font-family: 'Inter', sans-serif;
        animation: slideIn 0.3s ease-out;
    `;

    notification.innerHTML = `
        <h3 style="margin: 0 0 10px 0; font-size: 1.125rem; font-weight: 600;">${title}</h3>
        <p style="margin: 0; font-size: 0.875rem; line-height: 1.5; opacity: 0.9;">${message.replace(/\n/g, '<br>')}</p>
    `;

    document.body.appendChild(notification);

    // Add slide-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add smooth scroll behavior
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
