/**
 * Modal System
 * Handles all modal dialogs in the application
 */

// Modal management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
function initModals() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
}

// Quick add function
function quickAdd(type) {
    closeModal('quickAddModal');
    
    const tabMap = {
        'food': 'food',
        'exercise': 'exercise',
        'water': 'water',
        'scan': 'food'
    };
    
    const tab = tabMap[type];
    if (tab && window.switchTab) {
        window.switchTab(tab);
        
        // Scroll to form
        setTimeout(() => {
            if (type === 'scan') {
                const section = document.querySelector('.nutri-scan-section');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
            } else {
                const form = document.querySelector(`#${tab} .log-form`);
                if (form) form.scrollIntoView({ behavior: 'smooth' });
            }
        }, 300);
    }
}

// Export functions
if (typeof window !== 'undefined') {
    window.modals = {
        open: openModal,
        close: closeModal,
        init: initModals,
        quickAdd: quickAdd
    };
    
    // Make functions globally available for onclick handlers
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.quickAdd = quickAdd;
}

