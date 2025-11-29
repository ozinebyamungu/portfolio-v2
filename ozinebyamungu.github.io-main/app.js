// Function to save image to localStorage as base64
function saveImageToStorage(base64String) {
    try {
        localStorage.setItem('profilePhoto', base64String);
    } catch (e) {
        console.error('Error saving image:', e);
        // If localStorage is full, try to clear old data
        if (e.name === 'QuotaExceededError') {
            alert('Storage is full. Please clear some data and try again.');
        }
    }
}

// Function to load image from localStorage
function loadImageFromStorage() {
    const savedImage = localStorage.getItem('profilePhoto');
    if (savedImage) {
        const img = document.getElementById('profile-photo');
        const placeholder = document.getElementById('photo-placeholder');

        img.src = savedImage;
        img.style.display = 'block';
        if (placeholder) {
            placeholder.style.display = 'none';
        }
        return true;
    }
    return false;
}

// Load background images from localStorage
function loadBackgroundImages() {
    // Home hero background (wedding fun)
    const homeBg = localStorage.getItem('homeBackground');
    if (homeBg) {
        const overlay = document.querySelector('.hero-background-overlay');
        if (overlay) {
            overlay.style.backgroundImage = `url(${homeBg})`;
        }
    }

    // Goals section background (watering can)
    const goalsBg = localStorage.getItem('goalsBackground');
    if (goalsBg) {
        const overlay = document.querySelector('.goals-background-overlay');
        if (overlay) {
            overlay.style.backgroundImage = `url(${goalsBg})`;
        }
    }

    // About section images
    const aboutWedding = localStorage.getItem('aboutWedding');
    if (aboutWedding) {
        const img = document.getElementById('about-wedding-img');
        const placeholder = document.getElementById('about-wedding-placeholder');
        if (img) {
            img.src = aboutWedding;
            img.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }
    }

    const aboutClimbing = localStorage.getItem('aboutClimbing');
    if (aboutClimbing) {
        const img = document.getElementById('about-climbing-img');
        const placeholder = document.getElementById('about-climbing-placeholder');
        if (img) {
            img.src = aboutClimbing;
            img.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }
    }

    const aboutFamily = localStorage.getItem('aboutFamily');
    if (aboutFamily) {
        const img = document.getElementById('about-family-img');
        const placeholder = document.getElementById('about-family-placeholder');
        if (img) {
            img.src = aboutFamily;
            img.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }
    }

    const aboutFancy = localStorage.getItem('aboutFancy');
    if (aboutFancy) {
        const img = document.getElementById('about-fancy-img');
        const placeholder = document.getElementById('about-fancy-placeholder');
        if (img) {
            img.src = aboutFancy;
            img.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }
    }
}

// Function to handle file upload
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Check if it's an image
    if (!file.type.match('image.*')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image is too large. Please use an image smaller than 5MB.');
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        const base64String = e.target.result;
        const img = document.getElementById('profile-photo');
        const placeholder = document.getElementById('photo-placeholder');

        // Display the image
        img.src = base64String;
        img.style.display = 'block';
        if (placeholder) {
            placeholder.style.display = 'none';
        }

        // Save to localStorage
        saveImageToStorage(base64String);

        // Show success message
        const successMsg = document.createElement('div');
        successMsg.textContent = 'Photo uploaded successfully!';
        successMsg.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #4CAF50; color: white; padding: 1rem 1.5rem; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.2); z-index: 10000; font-weight: 600;';
        document.body.appendChild(successMsg);

        setTimeout(() => {
            successMsg.style.opacity = '0';
            successMsg.style.transition = 'opacity 0.3s ease';
            setTimeout(() => successMsg.remove(), 300);
        }, 2000);
    };

    reader.onerror = function () {
        alert('Error reading the file. Please try again.');
    };

    reader.readAsDataURL(file);
}

// Function to handle background image upload
function handleBackgroundUpload(inputId, storageKey, targetSelector) {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (!file || !file.type.match('image.*')) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            const base64 = e.target.result;
            localStorage.setItem(storageKey, base64);

            if (targetSelector) {
                const target = document.querySelector(targetSelector);
                if (target) {
                    target.style.backgroundImage = `url(${base64})`;
                }
            }

            // Also update image elements if it's an image upload
            if (storageKey.includes('about')) {
                const imgId = storageKey.replace('about', 'about-').toLowerCase() + '-img';
                const img = document.getElementById(imgId);
                if (img) {
                    img.src = base64;
                    img.style.display = 'block';
                }
            }
        };
        reader.readAsDataURL(file);
    });
}

// Wait for the entire HTML document to be loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Load all background images
    loadBackgroundImages();

    // Set up background image uploads

    function setupImageUpload(inputId, storageKey, targetSelector, imgId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (!file || !file.type.match('image.*')) {
                alert('Please select an image file');
                return;
            }

            const reader = new FileReader();
            reader.onload = function (e) {
                const base64 = e.target.result;
                localStorage.setItem(storageKey, base64);

                if (targetSelector) {
                    const target = document.querySelector(targetSelector);
                    if (target) {
                        target.style.backgroundImage = `url(${base64})`;
                    }
                }

                if (imgId) {
                    const img = document.getElementById(imgId);
                    if (img) {
                        img.src = base64;
                        img.style.display = 'block';
                        // Hide placeholder
                        const placeholderId = imgId.replace('-img', '-placeholder');
                        const placeholder = document.getElementById(placeholderId);
                        if (placeholder) {
                            placeholder.style.display = 'none';
                        }
                    }
                }

                // Show success message
                const msg = document.createElement('div');
                msg.textContent = 'Image uploaded successfully!';
                msg.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #06ffa5; color: #000; padding: 1rem 1.5rem; border: 3px solid #000; box-shadow: 4px 4px 0px #000; z-index: 10000; font-weight: 700;';
                document.body.appendChild(msg);
                setTimeout(() => msg.remove(), 2000);
            };
            reader.readAsDataURL(file);
        });
    }
    // Section navigation - show/hide sections instead of scrolling
    const sections = {
        'home': document.getElementById('home'),
        'about': document.getElementById('about'),
        'skills': document.getElementById('skills'),
        'projects': document.getElementById('projects'),
        'experience': document.getElementById('experience'),
        'contact': document.getElementById('contact'),
        'goals': document.getElementById('goals')
    };

    // Function to show a specific section and hide all others (independent pages)
    const showSection = (sectionId) => {
        // Hide ALL sections first
        Object.keys(sections).forEach(key => {
            if (sections[key]) {
                sections[key].style.display = 'none';
            }
        });

        // Show only the requested section
        if (sections[sectionId]) {
            sections[sectionId].style.display = 'block';
            // Scroll to top of page
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Reload images when showing sections (in case they were hidden)
            setTimeout(() => {
                loadBackgroundImages();
            }, 100);
        }
    };

    // Set up navigation click handlers
    document.querySelectorAll('.portfolio-nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const sectionId = href.substring(1); // Remove the #
                showSection(sectionId);

                // Update active nav state
                document.querySelectorAll('.portfolio-nav a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Initialize: show only home on page load
    showSection('home');

    // Update hero buttons to use new navigation
    document.querySelectorAll('.hero-buttons a[href^="#"]').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                const sectionId = href.substring(1);
                showSection(sectionId);

                // Update active nav state
                document.querySelectorAll('.portfolio-nav a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === href) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // --- 1. Element Selections ---
    const modal = document.getElementById('book-modal');
    const closeModalButton = document.getElementById('close-book');
    const flipbook = document.getElementById('flipbook');
    const goalLinks = document.querySelectorAll('.dropdown-item a');
    const heroButton = document.querySelector('.cta-button');
    const noteAreas = document.querySelectorAll('.journal-notes');
    const prevButton = document.getElementById('prev-page');
    const nextButton = document.getElementById('next-page');
    const pageIndicator = document.getElementById('page-indicator');
    const openGoalsBookBtn = document.getElementById('open-goals-book');

    // --- 2. Flipbook State ---
    let currentPage = 1;
    let totalPages = 6; // Will be updated based on view
    let isFlipping = false;
    let isMobileView = window.innerWidth <= 768;

    // Update state on resize
    window.addEventListener('resize', () => {
        const wasMobile = isMobileView;
        isMobileView = window.innerWidth <= 768;

        if (wasMobile !== isMobileView) {
            // View changed, reset display
            updateFlipbookDisplay();
            updatePageIndicator();
            updateNavigationButtons();
        }
    });

    // --- 3. Modal Functions ---
    const openModal = (targetPage = 1) => {
        modal.classList.remove('modal-hidden');

        // On mobile, each page is shown individually (pages 1-12)
        // On desktop, pages are shown as spreads (spreads 1-6)
        // targetPage represents the spread number when called from links
        if (isMobileView) {
            // Convert spread number to first page of that spread
            // Spread 1 -> pages 1-2, Spread 2 -> pages 3-4, etc.
            currentPage = (targetPage - 1) * 2 + 1;
        } else {
            currentPage = targetPage;
        }

        updateFlipbookDisplay();
        updatePageIndicator();
        updateNavigationButtons();
        // Load notes when modal opens
        loadNotes();
        // Update character counts for visible notes
        setTimeout(() => {
            const visibleNoteAreas = document.querySelectorAll('.book-page:not([style*="display: none"]) .journal-notes');
            visibleNoteAreas.forEach(area => updateCharCount(area));
        }, 100);
    };

    const closeModal = () => {
        modal.classList.add('modal-hidden');
        // Save notes when closing
        saveAllNotes();
    };

    // --- 4. Flipbook Display Logic ---
    const updateFlipbookDisplay = () => {
        // Scope to the specific flipbook container
        const allPages = flipbook.querySelectorAll('.book-page');
        const totalElements = allPages.length;

        // Update total pages based on view
        if (isMobileView) {
            totalPages = totalElements; // 1 page per view
        } else {
            totalPages = Math.ceil(totalElements / 2); // 2 pages per view
        }

        // Ensure current page is valid
        if (currentPage > totalPages) currentPage = totalPages;
        if (currentPage < 1) currentPage = 1;

        // Calculate which pages to show
        let startIndex;
        let endIndex;

        if (isMobileView) {
            // Show 1 page
            startIndex = currentPage - 1;
            endIndex = startIndex + 1;
        } else {
            // Show 2 pages (spread)
            startIndex = (currentPage - 1) * 2;
            endIndex = startIndex + 2;
        }

        // Show/Hide pages
        allPages.forEach((page, index) => {
            if (index >= startIndex && index < endIndex) {
                page.style.display = 'block';
                page.style.opacity = '1';
                page.style.zIndex = '1';
                // Reset transform
                page.style.transform = 'rotateY(0deg)';
                page.classList.remove('page-coming-in');
            } else {
                page.style.display = 'none';
                page.style.opacity = '0';
                page.style.zIndex = '0';
                page.style.transform = '';
                page.classList.remove('page-coming-in');
            }
        });

        // Reset flipbook state
        flipbook.classList.remove('flipping-forward', 'flipping-backward');
    };

    // --- 5. Page Navigation ---
    const goToPage = (pageNumber) => {
        if (isFlipping || pageNumber < 1 || pageNumber > totalPages) return;

        isFlipping = true;

        // Scope to the specific flipbook container
        const allPages = flipbook.querySelectorAll('.book-page');

        let currentStartIndex, targetStartIndex, pagesToShow;

        if (isMobileView) {
            currentStartIndex = currentPage - 1;
            targetStartIndex = pageNumber - 1;
            pagesToShow = 1;
        } else {
            currentStartIndex = (currentPage - 1) * 2;
            targetStartIndex = (pageNumber - 1) * 2;
            pagesToShow = 2;
        }

        // Show target pages before animation
        if (pageNumber > currentPage) {
            // Flipping forward
            for (let i = targetStartIndex; i < targetStartIndex + pagesToShow && i < allPages.length; i++) {
                allPages[i].style.display = 'block';
                allPages[i].style.opacity = '0';
                allPages[i].classList.add('page-coming-in');
                allPages[i].style.zIndex = '0';
            }
        } else if (pageNumber < currentPage) {
            // Flipping backward
            for (let i = targetStartIndex; i < targetStartIndex + pagesToShow && i < allPages.length; i++) {
                allPages[i].style.display = 'block';
                allPages[i].style.opacity = '0';
                allPages[i].classList.add('page-coming-in');
                allPages[i].style.zIndex = '0';
                // If desktop and right page, start flipped
                if (!isMobileView && allPages[i].classList.contains('page-right')) {
                    allPages[i].style.transform = 'rotateY(-180deg)';
                }
            }
        }

        // Remove any existing flip classes
        flipbook.classList.remove('flipping-forward', 'flipping-backward');

        // Small delay to ensure pages are rendered
        setTimeout(() => {
            // Add flip animation
            if (pageNumber > currentPage) {
                flipbook.classList.add('flipping-forward');
            } else if (pageNumber < currentPage) {
                flipbook.classList.add('flipping-backward');
            }

            currentPage = pageNumber;

            // After animation completes
            setTimeout(() => {
                updateFlipbookDisplay();
                flipbook.classList.remove('flipping-forward', 'flipping-backward');
                updatePageIndicator();
                updateNavigationButtons();
                isFlipping = false;
            }, 1500); // Match the CSS transition time (1.5s)
        }, 50);
    };

    const nextPage = () => {
        if (currentPage < totalPages) {
            goToPage(currentPage + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            goToPage(currentPage - 1);
        }
    };

    // --- 6. Update UI Elements ---
    const updatePageIndicator = () => {
        pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;
    };

    const updateNavigationButtons = () => {
        prevButton.disabled = currentPage === 1;
        nextButton.disabled = currentPage === totalPages;
    };

    // --- 7. Event Listeners for Navigation ---
    goalLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const page = parseInt(link.getAttribute('data-page'));
            if (page >= 1 && page <= totalPages) {
                openModal(page);
            }
        });
    });

    if (heroButton) {
        heroButton.addEventListener('click', (event) => {
            event.preventDefault();
            openModal(1);
        });
    }

    // Set up goals book button from portfolio section
    if (openGoalsBookBtn) {
        openGoalsBookBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(1);
        });
    }

    if (closeModalButton) {
        closeModalButton.addEventListener('click', closeModal);
    }

    // Close modal when clicking overlay (specifically for Goals modal only)
    // Note: This only applies to the old goals modal (#book-modal), not the new BookModal instances
    const goalsModalOverlay = document.querySelector('#book-modal .modal-overlay');
    if (goalsModalOverlay) {
        goalsModalOverlay.addEventListener('click', (e) => {
            // Only close if clicking directly on the overlay AND the goals modal is visible
            // This prevents interference with other modals
            const goalsModal = document.getElementById('book-modal');
            if (e.target === goalsModalOverlay && goalsModal && !goalsModal.classList.contains('modal-hidden')) {
                e.stopPropagation();
                closeModal();
            }
        });
    }

    // Navigation buttons
    if (prevButton) {
        prevButton.addEventListener('click', prevPage);
    }

    if (nextButton) {
        nextButton.addEventListener('click', nextPage);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
        if (modal.classList.contains('modal-hidden')) return;

        if (event.key === 'ArrowLeft') {
            prevPage();
        } else if (event.key === 'ArrowRight') {
            nextPage();
        } else if (event.key === 'Escape') {
            closeModal();
        }
    });

    // --- 8. LocalStorage for Journal Notes ---
    const loadNotes = () => {
        noteAreas.forEach(area => {
            const savedText = localStorage.getItem(area.id);
            if (savedText !== null) {
                area.value = savedText;
            }
            // Update character count on load
            updateCharCount(area);
        });
    };

    const saveNote = (event) => {
        const area = event.target;
        const noteId = area.id;

        // Show saving indicator
        const saveIndicator = document.getElementById(`save-indicator-${noteId.replace('notes-', '')}`);
        if (saveIndicator) {
            saveIndicator.textContent = 'Saving...';
            saveIndicator.classList.add('saving');
            saveIndicator.classList.remove('saved');
        }

        // Save to localStorage
        localStorage.setItem(noteId, area.value);

        // Update character count
        updateCharCount(area);

        // Show saved indicator after a short delay
        setTimeout(() => {
            if (saveIndicator) {
                saveIndicator.textContent = 'Saved';
                saveIndicator.classList.remove('saving');
                saveIndicator.classList.add('saved');
            }
        }, 300);
    };

    const saveAllNotes = () => {
        noteAreas.forEach(area => {
            localStorage.setItem(area.id, area.value);
            updateCharCount(area);
        });
    };

    // Update character count
    const updateCharCount = (textarea) => {
        const noteId = textarea.id;
        const charCountElement = document.getElementById(`char-count-${noteId.replace('notes-', '')}`);
        if (charCountElement) {
            const count = textarea.value.length;
            charCountElement.textContent = `${count} character${count !== 1 ? 's' : ''}`;
        }
    };

    // Clear notes function
    const clearNotes = (noteId) => {
        if (confirm('Are you sure you want to clear all notes? This cannot be undone.')) {
            const textarea = document.getElementById(noteId);
            if (textarea) {
                textarea.value = '';
                localStorage.removeItem(noteId);
                updateCharCount(textarea);

                // Update save indicator
                const noteName = noteId.replace('notes-', '');
                const saveIndicator = document.getElementById(`save-indicator-${noteName}`);
                if (saveIndicator) {
                    saveIndicator.textContent = 'Cleared';
                    saveIndicator.classList.remove('saving', 'saved');
                    setTimeout(() => {
                        saveIndicator.textContent = 'Saved';
                        saveIndicator.classList.add('saved');
                    }, 1000);
                }
            }
        }
    };

    // Add event listeners to all text areas
    noteAreas.forEach(area => {
        // Save on input for real-time saving
        area.addEventListener('input', saveNote);
        // Also save on blur (when user clicks away)
        area.addEventListener('blur', saveNote);
        // Update character count on input
        area.addEventListener('input', () => updateCharCount(area));
    });

    // Add event listeners to clear buttons
    const clearButtons = document.querySelectorAll('.clear-notes-btn');
    clearButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const noteId = button.getAttribute('data-note-id');
            clearNotes(noteId);
        });
    });

    // Auto-save every 30 seconds
    setInterval(() => {
        if (!modal.classList.contains('modal-hidden')) {
            saveAllNotes();
        }
    }, 30000);

    // --- 9. Initialize ---
    // Load notes on page load
    loadNotes();

    // Initialize flipbook display
    updateFlipbookDisplay();
    updatePageIndicator();
    updateNavigationButtons();

    // Prevent modal from closing when clicking inside the flipbook
    const flipbookContainer = document.querySelector('.flipbook-container');
    if (flipbookContainer) {
        flipbookContainer.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    }

    // Prevent modal from closing when clicking controls
    const flipbookControls = document.querySelector('.flipbook-controls');
    if (flipbookControls) {
        flipbookControls.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    }

    // --- REUSABLE MODAL SYSTEM ---
    class BookModal {
        constructor(modalId) {
            this.modalId = modalId;
            this.modal = document.getElementById(`${modalId}-modal`);
            this.closeButton = document.getElementById(`close-${modalId}`);
            this.flipbook = document.getElementById(`${modalId}-flipbook`);
            this.prevButton = document.getElementById(`${modalId}-prev`);
            this.nextButton = document.getElementById(`${modalId}-next`);
            this.pageIndicator = document.getElementById(`${modalId}-indicator`);
            this.overlay = this.modal ? this.modal.querySelector('.modal-overlay') : null;

            this.currentPage = 1;
            this.totalPages = 0;
            this.isFlipping = false;
            this.isMobileView = window.innerWidth <= 768;

            this.setupEventListeners();

            // Update mobile view on resize
            window.addEventListener('resize', () => {
                const wasMobile = this.isMobileView;
                this.isMobileView = window.innerWidth <= 768;

                if (wasMobile !== this.isMobileView && !this.modal.classList.contains('modal-hidden')) {
                    this.updateDisplay();
                }
            });
        }

        setupEventListeners() {
            if (!this.modal) return;

            if (this.closeButton) {
                this.closeButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.close();
                });
            }

            if (this.overlay) {
                this.overlay.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.close();
                });
            }

            if (this.prevButton) {
                this.prevButton.addEventListener('click', () => this.prevPage());
            }

            if (this.nextButton) {
                this.nextButton.addEventListener('click', () => this.nextPage());
            }

            // Prevent closing when clicking inside flipbook
            const container = this.modal.querySelector('.flipbook-container');
            if (container) {
                container.addEventListener('click', (e) => e.stopPropagation());
            }

            const controls = this.modal.querySelector('.flipbook-controls');
            if (controls) {
                controls.addEventListener('click', (e) => e.stopPropagation());
            }
        }

        open(targetPage = 1) {
            if (!this.modal) return;

            this.modal.classList.remove('modal-hidden');
            this.currentPage = targetPage;
            this.updateDisplay();
        }

        close() {
            if (!this.modal) return;
            this.modal.classList.add('modal-hidden');
            // Reset to first page when closing
            this.currentPage = 1;
            this.updateDisplay();

            // If closing case-studies modal, navigate back to case-studies section
            if (this.modalId === 'case-studies') {
                // Use setTimeout to ensure modal is fully closed before navigation
                setTimeout(() => {
                    if (typeof showSection === 'function') {
                        showSection('case-studies');
                    }
                }, 100);
            }
        }

        setContent(pages) {
            if (!this.flipbook) return;

            // Store raw pages count  
            this.flipbook.innerHTML = '';

            for (let i = 0; i < pages.length; i += 2) {
                // Left page
                const leftPage = document.createElement('div');
                leftPage.className = 'book-page page-left';
                leftPage.innerHTML = `<div class="page-inner">${pages[i]}</div>`;
                this.flipbook.appendChild(leftPage);

                // Right page (if exists)
                if (i + 1 < pages.length) {
                    const rightPage = document.createElement('div');
                    rightPage.className = 'book-page page-right';
                    rightPage.innerHTML = `<div class="page-inner">${pages[i + 1]}</div>`;
                    this.flipbook.appendChild(rightPage);
                }
            }

            this.updateDisplay();
        }

        updateDisplay() {
            if (!this.flipbook) return;

            const allPages = this.flipbook.querySelectorAll('.book-page');
            const totalElements = allPages.length;

            // Update total pages based on view
            if (this.isMobileView) {
                this.totalPages = totalElements; // 1 page per view
            } else {
                this.totalPages = Math.ceil(totalElements / 2); // 2 pages per view
            }

            // Ensure current page is valid
            if (this.currentPage > this.totalPages) this.currentPage = this.totalPages;
            if (this.currentPage < 1) this.currentPage = 1;

            // Calculate which pages to show
            let startIndex, endIndex;

            if (this.isMobileView) {
                // Show 1 page
                startIndex = this.currentPage - 1;
                endIndex = startIndex + 1;
            } else {
                // Show 2 pages (spread)
                startIndex = (this.currentPage - 1) * 2;
                endIndex = startIndex + 2;
            }

            allPages.forEach((page, index) => {
                if (index >= startIndex && index < endIndex) {
                    page.style.display = 'block';
                    page.style.opacity = '1';
                    page.style.zIndex = '1';
                    page.style.transform = 'rotateY(0deg)';
                    page.classList.remove('page-coming-in');
                } else {
                    page.style.display = 'none';
                    page.style.opacity = '0';
                    page.style.zIndex = '0';
                    page.style.transform = '';
                    page.classList.remove('page-coming-in');
                }
            });

            if (this.flipbook) {
                this.flipbook.classList.remove('flipping-forward', 'flipping-backward');
            }

            this.updatePageIndicator();
            this.updateNavigationButtons();
        }

        goToPage(pageNumber) {
            if (this.isFlipping || pageNumber < 1 || pageNumber > this.totalPages) return;

            this.isFlipping = true;

            const allPages = this.flipbook.querySelectorAll('.book-page');

            let currentStartIndex, targetStartIndex, pagesToShow;

            if (this.isMobileView) {
                currentStartIndex = this.currentPage - 1;
                targetStartIndex = pageNumber - 1;
                pagesToShow = 1;
            } else {
                currentStartIndex = (this.currentPage - 1) * 2;
                targetStartIndex = (pageNumber - 1) * 2;
                pagesToShow = 2;
            }

            if (pageNumber > this.currentPage) {
                for (let i = targetStartIndex; i < targetStartIndex + pagesToShow && i < allPages.length; i++) {
                    allPages[i].style.display = 'block';
                    allPages[i].style.opacity = '0';
                    allPages[i].classList.add('page-coming-in');
                    allPages[i].style.zIndex = '0';
                }
            } else if (pageNumber < this.currentPage) {
                for (let i = targetStartIndex; i < targetStartIndex + pagesToShow && i < allPages.length; i++) {
                    allPages[i].style.display = 'block';
                    allPages[i].style.opacity = '0';
                    allPages[i].classList.add('page-coming-in');
                    allPages[i].style.zIndex = '0';
                    if (!this.isMobileView && allPages[i].classList.contains('page-right')) {
                        allPages[i].style.transform = 'rotateY(-180deg)';
                    }
                }
            }

            this.flipbook.classList.remove('flipping-forward', 'flipping-backward');

            setTimeout(() => {
                if (pageNumber > this.currentPage) {
                    this.flipbook.classList.add('flipping-forward');
                } else if (pageNumber < this.currentPage) {
                    this.flipbook.classList.add('flipping-backward');
                }

                this.currentPage = pageNumber;

                setTimeout(() => {
                    this.updateDisplay();
                    this.isFlipping = false;
                }, 1500);
            }, 50);
        }

        nextPage() {
            if (this.currentPage < this.totalPages) {
                this.goToPage(this.currentPage + 1);
            }
        }

        prevPage() {
            if (this.currentPage > 1) {
                this.goToPage(this.currentPage - 1);
            }
        }

        updatePageIndicator() {
            if (this.pageIndicator && this.totalPages > 0) {
                this.pageIndicator.textContent = `Page ${this.currentPage} of ${this.totalPages}`;
            }
        }

        updateNavigationButtons() {
            if (this.prevButton) {
                this.prevButton.disabled = this.currentPage === 1;
            }
            if (this.nextButton) {
                this.nextButton.disabled = this.currentPage === this.totalPages;
            }
        }
    }

    // Initialize all modals
    const modals = {
        'case-studies': new BookModal('case-studies'),
        'requirements-docs': new BookModal('requirements-docs'),
        'use-cases': new BookModal('use-cases'),
        'database-design': new BookModal('database-design'),
        'sql-examples': new BookModal('sql-examples'),
        'uml-diagrams': new BookModal('uml-diagrams'),
        'systems-analysis': new BookModal('systems-analysis'),
        'consulting-project': new BookModal('consulting-project'),
        'linux-labs': new BookModal('linux-labs'),
        'dream-team-db': new BookModal('dream-team-db'),
        'csharp-programs': new BookModal('csharp-programs'),
        'amazon-project': new BookModal('amazon-project'),
        'ben-consulting': new BookModal('ben-consulting'),
        'ufd': new BookModal('ufd'),
        'rtm': new BookModal('rtm')
    };

    // Add section to sections object for case-studies
    sections['case-studies'] = document.getElementById('case-studies');

    // Event handler for clickable skills
    document.querySelectorAll('.clickable-skill').forEach(skill => {
        skill.addEventListener('click', function () {
            const modalName = this.getAttribute('data-modal');
            if (modals[modalName]) {
                modals[modalName].open();
            }
        });
    });

    // Event handler for clickable tags
    document.querySelectorAll('.clickable-tag').forEach(tag => {
        tag.addEventListener('click', function () {
            const modalName = this.getAttribute('data-modal');
            if (modals[modalName]) {
                modals[modalName].open();
            }
        });
    });

    // Event handler for case studies button
    const openCaseStudiesBtn = document.getElementById('open-case-studies-book');
    if (openCaseStudiesBtn) {
        openCaseStudiesBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (modals['case-studies']) {
                modals['case-studies'].open();
            }
        });
    }

    // Keyboard navigation for all modals
    document.addEventListener('keydown', (event) => {
        // Find which modal is open
        for (const [name, modal] of Object.entries(modals)) {
            if (modal.modal && !modal.modal.classList.contains('modal-hidden')) {
                if (event.key === 'ArrowLeft') {
                    modal.prevPage();
                } else if (event.key === 'ArrowRight') {
                    modal.nextPage();
                } else if (event.key === 'Escape') {
                    modal.close();
                }
                break;
            }
        }
    });

    // Make modals globally accessible for content loading
    window.portfolioModals = modals;

    // --- SAMPLE CONTENT INITIALIZATION ---

    // SQL Examples Content - KimTay and StayWell Databases
    const sqlExamplesContent = [
        `<h2>KimTay Database - Schema Design & Data Population</h2>
        <div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/kimtay_image-1 2025-11-21 062910.png" alt="KimTay Database Schema - Table Definitions" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Database Schema Structure</h4>
                <p>This SQL script demonstrates comprehensive database design for the KimTay Pet Supplies business, implementing a normalized relational database structure with proper table definitions, primary keys, foreign key relationships, and data type specifications.</p>
                <p><strong>Table Definitions:</strong> The schema includes SALES_REP, CUSTOMER, ITEM, and INVOICES tables, each designed with appropriate data types (CHAR, VARCHAR, DECIMAL, DATE) and constraints. Primary keys ensure unique identification, while foreign keys maintain referential integrity between related entities.</p>
                <p><strong>Data Population:</strong> The script includes INSERT statements that populate each table with sample data, demonstrating proper data insertion techniques and transaction management. The BEGIN TRANSACTION and COMMIT TRANSACTION statements ensure data consistency and allow rollback if errors occur.</p>
                <p><strong>Business Logic:</strong> The schema supports a complete sales management system, tracking sales representatives, customer information, inventory items, and invoice transactions. This structure enables complex queries for sales analysis, inventory management, and customer relationship tracking.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/kimtay_iimage-22025-11-21 063201.png" alt="KimTay Database - Invoice Line Table" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Invoice Line Table & Composite Primary Key</h4>
                <p>The INVOICE_LINE table demonstrates advanced database design principles through the implementation of a composite primary key, combining INVOICE_NUM and ITEM_ID to uniquely identify each line item within an invoice.</p>
                <p><strong>Composite Key Design:</strong> This design pattern allows multiple items to be associated with a single invoice while preventing duplicate entries of the same item on the same invoice. The composite primary key ensures data integrity and supports efficient querying of invoice details.</p>
                <p><strong>Foreign Key Relationships:</strong> The table maintains referential integrity through foreign key relationships to both the INVOICES table (via INVOICE_NUM) and the ITEM table (via ITEM_ID), ensuring that only valid invoices and items can be referenced in invoice lines.</p>
                <p><strong>Data Attributes:</strong> The QUANTITY and QUOTED_PRICE columns capture essential transaction details, enabling accurate order processing, inventory tracking, and financial reporting. This structure supports complex business operations including order fulfillment, inventory management, and sales analysis.</p>
            </div>
        </div>`,
        `<h2>StayWell Database - Property Management Schema</h2>
        <div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/Staywell-image1 2025-11-21 063510.png" alt="StayWell Database Schema - Property Management" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Property Management Database Architecture</h4>
                <p>This SQL script implements a comprehensive property management database system for StayWell, demonstrating enterprise-level database design with multiple interrelated tables supporting property rental operations, owner management, and office administration.</p>
                <p><strong>Core Tables:</strong> The schema includes OWNER, PROPERTY, OFFICE, SERVICE_CATEGORY, and SERVICE_REQUEST tables, each designed with appropriate constraints and relationships. The OWNER table stores property owner information, while PROPERTY links to owners and offices, creating a hierarchical structure.</p>
                <p><strong>Data Relationships:</strong> Foreign key relationships ensure referential integrity between properties and owners, properties and offices, and service requests to properties. This normalized design prevents data redundancy and maintains consistency across the database.</p>
                <p><strong>Business Functionality:</strong> The database supports property listing, owner management, office operations, and service request tracking. The schema enables complex queries for property searches, maintenance scheduling, owner reporting, and operational analytics.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/staywell -image 2 2025-11-21 063713.png" alt="StayWell Database - Service Request Table" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Service Request Management & Maintenance Tracking</h4>
                <p>The SERVICE_REQUEST table demonstrates sophisticated maintenance workflow management, tracking service requests from initiation through completion with comprehensive status monitoring and resource allocation capabilities.</p>
                <p><strong>Service Request Attributes:</strong> The table captures essential maintenance information including property association, service category classification, office assignment, detailed descriptions, status tracking, estimated and actual hours, and scheduling information through the NEXT_SERVICE_DATE field.</p>
                <p><strong>Workflow Support:</strong> The STATUS column enables tracking of service requests through various stages (Open, Scheduled, In Progress, Completed), supporting operational workflow management. The EST_HOURS and SPENT_HOURS columns facilitate resource planning and performance analysis.</p>
                <p><strong>Integration Points:</strong> The table integrates with PROPERTY, SERVICE_CATEGORY, and OFFICE tables through foreign key relationships, enabling comprehensive reporting on maintenance patterns, category performance, and office workload distribution. This structure supports data-driven decision-making for property management operations.</p>
            </div>
        </div>`
    ];

    if (modals['sql-examples']) {
        modals['sql-examples'].setContent(sqlExamplesContent);
    }

    // Linux Labs Sample Content
    const linuxLabsContent = [
        `<h2>Linux System Administration Labs - CIS 481</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Lab Environment</h3>
                <p>Comprehensive hands-on laboratory exercises demonstrating proficiency in enterprise Linux system administration, network configuration, security hardening, and operational troubleshooting. All labs were conducted using VirtualBox virtualization platform with Labtainers containerized learning environment, simulating production server infrastructure.</p>
            </div>
            <div class="goal-section">
                <h3>Core Technical Competencies</h3>
                <ul>
                    <li><strong>Command-Line Interface Mastery:</strong> Advanced bash shell operations, piping, redirection, and text processing utilities (grep, sed, awk)</li>
                    <li><strong>User & Permission Management:</strong> Account creation, group administration, sudo privileges, and discretionary access control (DAC)</li>
                    <li><strong>Network Configuration:</strong> Static/dynamic IP addressing, routing tables, DNS resolution, and network interface management</li>
                    <li><strong>Security Hardening:</strong> Firewall configuration (UFW/iptables), SSH key-based authentication, and security auditing</li>
                    <li><strong>System Monitoring:</strong> Process management, resource utilization tracking, log analysis, and performance optimization</li>
                    <li><strong>Service Administration:</strong> Systemd service management, daemon configuration, and automated task scheduling</li>
                    <li><strong>Shell Scripting:</strong> Bash automation for system maintenance, backup operations, and administrative workflows</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <h3>Lab: User Management & Access Control</h3>
            <div class="code-container">
                <pre><code><span class="comment"># Create departmental user accounts with appropriate shell environments</span>
<span class="keyword">sudo</span> useradd -m -s /bin/bash -c <span class="string">"John Doe, IT Department"</span> jdoe
<span class="keyword">sudo</span> useradd -m -s /bin/bash -c <span class="string">"Jane Smith, Development"</span> jsmith
<span class="keyword">sudo</span> useradd -m -s /bin/bash -c <span class="string">"Bob Johnson, Database Admin"</span> bjohnson

<span class="comment"># Configure secure passwords with complexity requirements</span>
<span class="keyword">sudo</span> passwd jdoe
<span class="keyword">sudo</span> passwd jsmith
<span class="keyword">sudo</span> passwd bjohnson

<span class="comment"># Create functional groups for role-based access control</span>
<span class="keyword">sudo</span> groupadd developers
<span class="keyword">sudo</span> groupadd dbadmins
<span class="keyword">sudo</span> groupadd webmasters

<span class="comment"># Assign users to appropriate security groups</span>
<span class="keyword">sudo</span> usermod -aG sudo,developers jsmith
<span class="keyword">sudo</span> usermod -aG sudo,dbadmins bjohnson
<span class="keyword">sudo</span> usermod -aG webmasters jdoe

<span class="comment"># Configure file permissions for web server directories (rwxrwxr--)</span>
<span class="keyword">sudo</span> chmod 774 /var/www/html
<span class="keyword">sudo</span> chmod 644 /var/www/html/index.html
<span class="keyword">sudo</span> chmod 755 /var/www/cgi-bin

<span class="comment"># Set ownership for web content with group collaboration</span>
<span class="keyword">sudo</span> chown -R www-data:webmasters /var/www/html
<span class="keyword">sudo</span> chmod g+s /var/www/html  <span class="comment"># SetGID for inherited group ownership</span>

<span class="comment"># Audit user accounts and group memberships</span>
<span class="keyword">id</span> jsmith
<span class="keyword">groups</span> jsmith
<span class="keyword">getent</span> group developers
<span class="keyword">ls</span> -la /var/www/html</code></pre>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Access Control Security Model</h4>
                <p>This laboratory exercise implements role-based access control (RBAC) principles for multi-user Linux environments. User accounts are created with descriptive GECOS fields for organizational identification and assigned appropriate login shells. Functional security groups enable collaborative work while maintaining separation of duties between development, database administration, and web content management teams.</p>
                <p><strong>Permission Architecture:</strong> The implementation follows the principle of least privilege, granting sudo access only to senior staff while using SetGID bits on shared directories to ensure proper group ownership inheritance. File permissions follow the standard Unix permission model with read (4), write (2), and execute (1) bits configured appropriately for user, group, and other access levels.</p>
                <p><strong>Enterprise Application:</strong> This access control structure mirrors production environments where different teams require collaboration on shared resources while maintaining security boundaries. Web developers can update content collaboratively while the www-data service account maintains runtime ownership.</p>
            </div>
        </div>`,
        `<h2>Network Configuration & Troubleshooting Lab</h2>
        <div class="page-content">
            <h3>Network Interface Configuration & Diagnostics</h3>
            <div class="code-container">
                <pre><code><span class="comment"># Display all network interfaces and IP configurations</span>
<span class="keyword">ip</span> addr show
<span class="keyword">ip</span> link show
<span class="keyword">ifconfig</span> -a

<span class="comment"># Configure static IP address on primary interface</span>
<span class="keyword">sudo</span> ip addr add 192.168.1.100/24 dev eth0
<span class="keyword">sudo</span> ip link set eth0 up

<span class="comment"># Configure secondary interface for DMZ network</span>
<span class="keyword">sudo</span> ip addr add 10.0.0.50/24 dev eth1
<span class="keyword">sudo</span> ip link set eth1 up

<span class="comment"># Set default gateway for internet routing</span>
<span class="keyword">sudo</span> ip route add default via 192.168.1.1 dev eth0

<span class="comment"># Add static route for internal network</span>
<span class="keyword">sudo</span> ip route add 172.16.0.0/16 via 10.0.0.1 dev eth1

<span class="comment"># Configure DNS resolution</span>
<span class="keyword">sudo</span> nano /etc/resolv.conf
<span class="comment"># Add:</span>
<span class="comment">#   nameserver 8.8.8.8</span>
<span class="comment">#   nameserver 8.8.4.4</span>
<span class="comment">#   search company.local</span>

<span class="comment"># Test connectivity and routing</span>
<span class="keyword">ping</span> -c 4 192.168.1.1     <span class="comment"># Gateway</span>
<span class="keyword">ping</span> -c 4 8.8.8.8         <span class="comment"># External DNS</span>
<span class="keyword">ping</span> -c 4 google.com      <span class="comment"># Name resolution</span>
<span class="keyword">traceroute</span> google.com
<span class="keyword">mtr</span> -c 10 8.8.8.8         <span class="comment"># Network path analysis</span>

<span class="comment"># Network diagnostics and monitoring</span>
<span class="keyword">sudo</span> netstat -tuln        <span class="comment"># Listening ports</span>
<span class="keyword">sudo</span> netstat -r           <span class="comment"># Routing table</span>
<span class="keyword">sudo</span> ss -tunap            <span class="comment"># Socket statistics</span>
<span class="keyword">sudo</span> lsof -i             <span class="comment"># Open network connections</span>
<span class="keyword">nmap</span> -sT 192.168.1.0/24  <span class="comment"># Network discovery</span></code></pre>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Network Configuration Analysis</h4>
                <p>This comprehensive network administration lab covers enterprise-level network interface configuration, routing architecture, and systematic troubleshooting methodologies. The exercise implements multi-interface networking with separate segments for production traffic (eth0) and internal services (eth1), demonstrating network segmentation principles common in enterprise DMZ architectures.</p>
                <p><strong>Routing Configuration:</strong> Static routes direct traffic through appropriate gateways based on destination networks. The default gateway handles internet-bound traffic while internal routes optimize communication between network segments. DNS configuration includes primary and secondary nameservers with search domain specifications for simplified hostname resolution within the corporate domain.</p>
                <p><strong>Diagnostic Procedures:</strong> The troubleshooting workflow follows systematic OSI model verification, beginning with physical connectivity (link status), progressing through network layer routing (ping, traceroute), and examining transport layer services (netstat, ss). Advanced tools like mtr provide real-time path analysis while nmap enables network discovery and security assessment.</p>
            </div>
        </div>`,
        `<h2>Firewall & Security Hardening Lab</h2>
        <div class="page-content">
            <h3>UFW Firewall Configuration for Production Environment</h3>
            <div class="code-container">
                <pre><code><span class="comment"># Enable UFW firewall with logging</span>
<span class="keyword">sudo</span> ufw enable
<span class="keyword">sudo</span> ufw logging on

<span class="comment"># Configure default deny policy (whitelist approach)</span>
<span class="keyword">sudo</span> ufw default deny incoming
<span class="keyword">sudo</span> ufw default allow outgoing
<span class="keyword">sudo</span> ufw default deny routed

<span class="comment"># Allow SSH access from management network only</span>
<span class="keyword">sudo</span> ufw allow from 192.168.1.0/24 to any port 22 proto tcp
<span class="keyword">sudo</span> ufw limit 22/tcp  <span class="comment"># Rate limiting for brute-force protection</span>

<span class="comment"># Allow web server traffic</span>
<span class="keyword">sudo</span> ufw allow 80/tcp comment <span class="string">'HTTP web traffic'</span>
<span class="keyword">sudo</span> ufw allow 443/tcp comment <span class="string">'HTTPS encrypted web'</span>

<span class="comment"># Allow database connections from application servers</span>
<span class="keyword">sudo</span> ufw allow from 10.0.0.0/24 to any port 3306 proto tcp comment <span class="string">'MySQL'</span>
<span class="keyword">sudo</span> ufw allow from 10.0.0.0/24 to any port 5432 proto tcp comment <span class="string">'PostgreSQL'</span>

<span class="comment"># Allow DNS queries</span>
<span class="keyword">sudo</span> ufw allow 53

<span class="comment"># Block specific malicious IP addresses</span>
<span class="keyword">sudo</span> ufw deny from 203.0.113.0/24
<span class="keyword">sudo</span> ufw deny from 198.51.100.0/24

<span class="comment"># Check firewall status and rules</span>
<span class="keyword">sudo</span> ufw status verbose
<span class="keyword">sudo</span> ufw status numbered
<span class="keyword">sudo</span> ufw show added</code></pre>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Defense-in-Depth Security Strategy</h4>
                <p>This laboratory exercise implements comprehensive security hardening using UFW (Uncomplicated Firewall) with enterprise-grade configuration principles. The firewall employs a default-deny stance, explicitly whitelisting only necessary services while blocking all other inbound traffic. This approach minimizes the attack surface by ensuring only intentional services remain accessible to external networks.</p>
                <p><strong>Access Control Strategy:</strong> The configuration implements network-based access control, restricting SSH management access to the administrative subnet (192.168.1.0/24) while allowing public web traffic on standard HTTP/HTTPS ports. Database services remain isolated to the application server network (10.0.0.0/24), preventing direct external access to sensitive data stores. Rate limiting on SSH prevents brute-force authentication attacks by temporarily blocking repeat failed login attempts.</p>
                <p><strong>Operational Security:</strong> Logging enables security incident detection and forensic analysis. The commented firewall rules improve maintainability by documenting each rule's business purpose. Numbered rule display facilitates precise rule management and deletion when security requirements change. This configuration represents production-ready security hardening suitable for internet-facing Linux servers hosting multi-tier applications.</p>
            </div>
        </div>`
    ];

    if (modals['linux-labs']) {
        modals['linux-labs'].setContent(linuxLabsContent);
    }

    // Requirements Documentation Content (i3 - CIS 320)
    const requirementsDocsContent = [
        `<h2>System Requirements Overview</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Pets4Life Event Management System</h3>
                <p>To ensure the system meets the goals outlined in the vision document, it must implement specific features that address both user and stakeholder needs. These are divided into functional and non-functional requirements.</p>
            </div>
            <div class="goal-section">
                <h3>Functional vs Non-Functional Requirements</h3>
                <p>Functional requirements define what the system must do, such as enabling user registration or processing donations. Non-functional requirements describe how the system should perform, focusing on aspects like security, usability, and performance.</p>
            </div>
            <div class="goal-section">
                <h3>Risk Assessment</h3>
                <p>Each functional use case is assigned a risk level—Low, Medium, or High—to indicate the potential impact of failure or misuse. High-risk use cases often involve sensitive data, transactions, or account management, while low-risk ones typically support general content or administrative tasks.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Event Management Requirements</h3>
                <ul>
                    <li><strong>ID: SR013</strong> - Allow staff to create and manage public events, including details such as date, time, location, and participant limits.</li>
                    <li><strong>ID: SR014</strong> - Online registration and payment for events.</li>
                    <li><strong>ID: SR015</strong> - Automated confirmation and reminder emails to event participants.</li>
                    <li><strong>ID: SR016</strong> - Features to promote events on social media and other platforms.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Development Focus</h3>
                <p>Highlighting these risks helps guide development focus, security planning, and testing priorities. This ensures critical functionality receives appropriate attention during implementation.</p>
            </div>
        </div>`,
        `<h2>Use Case Diagram</h2>
        <div class="page-content">
            <div class="image-container">
                <img src="images2/small adaption system use case diagram.png" alt="Pet Adoption System Use Case Diagram">
            </div>
            <div class="goal-section" style="margin-top: 2rem;">
                <h3>System Actors</h3>
                <ul>
                    <li><strong>Staff Members</strong> - Create and manage events, adoption applications</li>
                    <li><strong>Public Users</strong> - Register for events, view pet profiles, apply for adoption</li>
                    <li><strong>System</strong> - Automated notifications and processing</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Use Case Flow Description</h3>
                <p>Staff members create events (Use Case 13), which can then be registered for and paid by pet owners or donors (Use Case 14).</p>
                <p>Once registered, the system automatically sends notifications (Use Case 15) to confirm and remind participants of upcoming events.</p>
                <p>Marketing staff can promote these events across social media or email campaigns (Use Case 16).</p>
                <p>Meanwhile, public users are able to view detailed pet profiles for adoption (Use Case 17). Shelter staff then manages the adoption applications for these pets (Use Case 18), approving or denying requests and updating each pet's status.</p>
            </div>
        </div>`,
        `<h2>System Requirements Detail</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Event Management System Requirements</h3>
                <ul>
                    <li><strong>SR013:</strong> System will allow staff to create event listings</li>
                    <li><strong>SR014:</strong> System will allow public registration for events</li>
                    <li><strong>SR015:</strong> System will allow users to make payment and donation</li>
                    <li><strong>SR016:</strong> System will support automated notifications</li>
                    <li><strong>SR017:</strong> System will support event promotion</li>
                    <li><strong>SR018:</strong> System will display comprehensive pet profiles</li>
                    <li><strong>SR019:</strong> System will support adoption application management</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Traceability Matrix</h3>
                <p>The traceability matrix maps use cases to system requirements, ensuring complete coverage and accountability:</p>
            </div>
            <div class="image-container" style="margin-top: 1.5rem;">
                <img src="images2/traciability metrix image.png" alt="Requirements Traceability Matrix">
            </div>
            <div class="goal-section" style="margin-top: 2rem;">
                <h3>Key Mappings</h3>
                <ul>
                    <li>UC13-UC14: Event creation and registration flow</li>
                    <li>UC15: Payment processing integration</li>
                    <li>UC16: Automated notification system</li>
                    <li>UC17-UC18: Event promotion and pet profile management</li>
                    <li>UC19: Adoption application workflow</li>
                </ul>
            </div>
        </div>`,
        `<h2>Product Prototype</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Event Registration Interface</h3>
                <p>The product prototype demonstrates the user-facing event registration and payment system, featuring intuitive form design and integrated payment processing.</p>
            </div>
            <div class="image-container" style="margin-top: 1.5rem;">
                <img src="images2/pet4life event registration prototype image.png" alt="Event Registration Prototype">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Prototype Features</h3>
                <ul>
                    <li><strong>Event Details:</strong> Clear display of date, time, location, and service description</li>
                    <li><strong>Registration Form:</strong> Collects essential user information (name, email, phone)</li>
                    <li><strong>Payment Integration:</strong> Support for multiple payment options (Google Pay, etc.)</li>
                    <li><strong>Capacity Management:</strong> Real-time display of spots remaining</li>
                    <li><strong>User Experience:</strong> Clean, accessible interface following modern design principles</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Business Impact</h3>
                <p>This design streamlines event registration, reduces administrative overhead, and provides a professional user experience that encourages community participation in Pets4Life events.</p>
            </div>
        </div>`
    ];

    if (modals['requirements-docs']) {
        modals['requirements-docs'].setContent(requirementsDocsContent);
    }

    // Database Design Content (i5 - CIS 320)
    const databaseDesignContent = [
        `<h2>Class Diagram - Pet4Life System Architecture</h2>
        <div class="page-content">
            <div class="image-container">
                <img src="images2/class diagram.png" alt="Pet4Life Class Diagram">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Class Diagram Narrative</h3>
                <p>The Pet4Life platform is designed as a comprehensive solution for pet welfare, adoption, and community support. At the core of the system is the User class, which stores essential information like user identification, authentication credentials, and contact details. This central class branches into specialized user roles including PetOwner, Donor, Volunteer, and Staff, each extending the base User functionality with role-specific capabilities.</p>
                <p>PetOwners interact primarily with their Pet records, which contain details about animals such as breed, species, and health information. They can also initiate AdoptionApplications when interested in adding new pets to their families. These applications are associated with relevant Documents that support the adoption process. Donors, meanwhile, create Donations that track financial contributions to the organization, maintaining details about amounts, dates, and specific program designations.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>System Architecture - User Roles and Relationships</h3>
                <p>The Volunteer role facilitates engagement with VolunteerActivities, implementing a many-to-many relationship that allows volunteers to participate in multiple activities while each activity can accommodate numerous volunteers. Staff members serve as content creators and event organizers, authoring Content entries and managing Events for the community. Some staff members have extended capabilities through the Administrator role, which they inherit from Staff and adds reporting and system management functions. Administrators generate Reports that provide insights into platform operations and outcomes.</p>
                <p>Supporting the user experience are SupportTickets and ChatbotInteractions, which provide mechanisms for users to receive assistance with platform functions. Messages facilitate communication between users, while Media elements enhance Content with visual and audio resources. This well-structured architecture enables Pet4Life to deliver a seamless experience for pet adoption, welfare support, volunteering, and community engagement, with clear relationship pathways between users, activities, and supporting data.</p>
            </div>
        </div>`,
        `<h2>Database Design - Entity Relationship Diagram</h2>
        <div class="page-content">
            <div class="image-container">
                <img src="images2/database design .png" alt="Pet4Life Database ERD">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Database Architecture Narrative</h3>
                <p>The database was designed to support the full operational workflow of Pets4Life, with a focus on pet adoption, donation management, volunteer tracking, content publishing, user engagement, and automated support services. The adoption process is driven by the connection between PetOwner, Pet, and AdoptionApplication, solving a real issue where owners needed to register multiple pets for adoption or appointments.</p>
                <p>Financial contributions are tracked through the Donor, Donation, and TransactionHistory tables, with administrative oversight added by linking the Administrator entity to reviewed transactions. Volunteer activity is handled through Volunteer, VolunteerHours, Event, and the bridge table VolunteerEvent, which manages the many-to-many relationship between volunteers and events.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Data Integration and System Workflow</h3>
                <p>User interaction is captured through the User, Comment, Notification, and Analytics entities, allowing Pets4Life to monitor engagement and platform responsiveness. Internally, Staff create content, Administrator roles approve it, and the ContentManagementSystem manages publishing. Additional automation and support needs are addressed through Chatbot, FAQ, TicketingSystem, Customer Support Staff, and System Admin, which together form a responsive help system and technical infrastructure.</p>
                <p>Every entity in the database is directly connected to another, ensuring full normalization and data integrity. This structure addresses the organization's real-world pain points—such as donation transparency, scalable volunteer tracking, and multi-pet registration—while remaining scalable, secure, and easy to manage moving forward.</p>
            </div>
        </div>`,
        `<h2>Database Definitions - Core Entity Structures</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Pets Entity</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 2rem;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Attribute</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Definition</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Type</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Size</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Key</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Pet_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Unique ID for the pet</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Primary</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Employee_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Staff reference</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Foreign</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Pet's name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Species</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Species of the pet</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Breed</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Breed of the pet</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Age</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Age of the pet</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Gender</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Gender of the pet</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">10 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Status</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Adoption status</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                    </tbody>
                </table>
                <h3>Pet Owner Entity</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Attribute</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Definition</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Type</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Size</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Key</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Unique ID for the pet owner</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Primary</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">SysAdmin_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Unique system admin ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Foreign</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner's name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Email</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner's email</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Phone_num</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner's phone number</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">15 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Address</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner's address</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                    </tbody>
                </table>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>User Entity</h3>
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 2rem;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Attribute</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Definition</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Type</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Size</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Key</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">User_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Unique user ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Primary</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Owner_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Unique ID for the pet owner</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Foreign</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">User's name</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Email</td><td style="padding: 0.5rem; border: 1px solid #ddd;">User's email</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Phone_num</td><td style="padding: 0.5rem; border: 1px solid #ddd;">User's phone number</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">15 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                    </tbody>
                </table>
                <h3>Notification Entity</h3>
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Attribute</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Definition</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Type</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Size</th>
                            <th style="padding: 0.75rem; text-align: left; border: 1px solid #ddd;">Key</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Noti_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Notification ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Primary</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Employee_ID</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Staff reference</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Int</td><td style="padding: 0.5rem; border: 1px solid #ddd;">4 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Foreign</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Recipient</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Recipient's name/email</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Subject</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Subject line</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">255 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Schedule</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Scheduled time</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Date</td><td style="padding: 0.5rem; border: 1px solid #ddd;">8 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                        <tr><td style="padding: 0.5rem; border: 1px solid #ddd;">Status</td><td style="padding: 0.5rem; border: 1px solid #ddd;">Notification status</td><td style="padding: 0.5rem; border: 1px solid #ddd;">String</td><td style="padding: 0.5rem; border: 1px solid #ddd;">50 Bytes</td><td style="padding: 0.5rem; border: 1px solid #ddd;">No</td></tr>
                    </tbody>
                </table>
            </div>
        </div>`,
        `<h2>User Interface Navigation Diagram</h2>
        <div class="page-content">
            <div class="image-container">
                <img src="images2/User Interface Navigation Diagram -image.png" alt="UI Navigation Diagram">
            </div>
            <div class="goal-section" style="margin-top: 2rem;">
                <h3>User Interface Diagram Narrative</h3>
                <p>This is a User Interface Diagram that depicts the connection between different parts of the proposed Pet4Life system. These connections explain how different users will interact with the system and how separate parts of the system will interact with each other.</p>
                <p>The diagram illustrates the complete user journey from login through content management, event registration, pet adoption workflows, and administrative functions. Each module connects logically to provide seamless navigation and efficient task completion for all user roles within the Pet4Life ecosystem.</p>
            </div>
        </div>`,
        `<h2>Project Timeline - Gantt Chart</h2>
        <div class="page-content">
            <div class="image-container">
                <img src="images2/Gantt Chart Diagram_image.png" alt="Project Gantt Chart">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Gantt Chart Narrative - Project Timeline</h3>
                <p>The project starts with the Gantt chart and Document creation in 25 days, starting 3/11/2025 (ID300, ID301). System Requirements (ID302) will be completed by 3/15/2025; these will specify the use case (ID303) system which will be done by 4/1/2025. Matrix (ID304) will take 5 days and 12 days for Use Case Diagram (ID305), both depending on System Requirements (ID302) and Use Case (ID303).</p>
                <p>Gantt Chart (ID500) update will be in the next phase. Database Design (ID501) and Definition (ID502) take 4 days to complete each. Additionally, Screen Layout (ID503) will need 4 days as well. All these depend on Class Diagram (ID504), which takes 2 days. In the final step, User Interface Navigation will yield 6 days.</p>
            </div>
            <div class="goal-section">
                <h3>Critical Path Analysis</h3>
                <p>The project timeline demonstrates clear task dependencies and parallel work streams. The initial phase (ID300-ID306) focuses on requirements gathering and system design, establishing the foundation for implementation. The second phase (ID500-ID505) concentrates on database architecture, user interface design, and navigation structure, building upon the completed requirements analysis. This phased approach ensures systematic development while allowing team members to work concurrently on independent deliverables, optimizing project efficiency and maintaining quality standards throughout the systems development lifecycle.</p>
            </div>
        </div>`
    ];

    if (modals['database-design']) {
        modals['database-design'].setContent(databaseDesignContent);
    }

    // Placeholder content for other modals (to be replaced with user content)
    const placeholderContent = [
        `<h2>Content Placeholder</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Awaiting Content</h3>
                <p>This section will be populated with your content from the respective documents.</p>
                <p>Please provide the content you'd like to display here.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Ready for Your Content</h4>
                <p>Once you provide the content, it will be beautifully formatted in this book-style layout with proper typography and styling.</p>
            </div>
        </div>`
    ];

    // Case Studies Content (CIS 495)
    const caseStudiesContent = [
        `<h2>Subway Smart Fridges and Facial Recognition</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>A Strategic and Ethical Review</h3>
                <p><strong>Student:</strong> Ozine Byamungu | <strong>Course:</strong> CIS 495-01-4258 | <strong>Professor:</strong> Gregory Reinhardt</p>
                <p><strong>Institution:</strong> University of Louisville | <strong>Term:</strong> Fall 2025</p>
            </div>
            <div class="goal-section">
                <h3>Identification of the Business Issue</h3>
                <p>Subway is testing smart fridges that use artificial intelligence and facial recognition to offer food without staff present. The main issue is how to use this technology to grow the business without harming customer trust or going against what people expect from the Subway brand. Subway needs to balance convenience, food safety, and privacy while expanding into new locations such as hospitals, campuses, hotels, and airports. The company must find a path that improves customer access but does not create concern about personal data or make the brand feel cold or risky.</p>
            </div>
            <div class="goal-section">
                <h3>Industry and Competitive Analysis</h3>
                <p>The fast food and quick service industry is moving toward faster ordering, automated systems, and contactless service. Large brands like McDonalds are already using smart kiosks and artificial intelligence. New players in retail are using machine vision and automated checkout. This creates competition for speed and convenience, which pushes Subway to innovate to stay relevant. At the same time, food customers still value trust, cleanliness, a familiar experience, and simple interactions. If technology feels confusing or invasive, customers may choose a brand that feels safer or easier. The smartest move for Subway is innovation with clear communication, strong privacy steps, and steady quality control.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Stakeholder Identification</h3>
                <p>Key stakeholders include the following groups:</p>
                <ul>
                    <li><strong>Customers</strong> want easy access to food, fair prices, clear privacy choices, and safe handling</li>
                    <li><strong>Franchise owners</strong> want growth but may worry that machines could take away sales from stores</li>
                    <li><strong>Employees</strong> need clarity on new roles such as machine stocking, quality checks, and support</li>
                    <li><strong>Corporate leadership</strong> is focused on growth, brand trust, safety, and staying competitive</li>
                    <li><strong>Regulators and privacy groups</strong> monitor biometric use and fairness in data collection</li>
                    <li><strong>Property partners</strong> such as hospitals and schools need safe, trustworthy food options on site</li>
                </ul>
                <p>Subway needs a plan that respects privacy, protects franchise relationships, and supports employees while meeting customer expectations.</p>
            </div>
            <div class="goal-section">
                <h3>Alternatives and Justification</h3>
                <p><strong>Alternative One:</strong> Use smart fridges without facial recognition and rely only on standard payment methods. This allows Subway to expand access in busy locations and test the model with no privacy concerns. The focus here is convenience and reach, not data collection or automation pressure.</p>
                <p><strong>Alternative Two:</strong> Adopt a hybrid support model. Place smart fridges in locations where a staff member is nearby or rotates through the area. The employee would stock the machine, answer customer questions, provide reassurance, and help anyone who prefers human interaction. This keeps trust high, supports theft prevention, and protects the brand's friendly feel while still using automation for speed.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Alternative Three and Recommendation</h3>
                <p><strong>Alternative Three:</strong> Offer facial recognition only as a voluntary opt in and provide a human assist option for customers who decline. If someone does not consent, they can still complete their purchase with help from an employee when available, or through a simple manual process. This protects individual choice, supports privacy expectations, and still allows Subway to learn from the technology without forcing it on the entire customer base.</p>
            </div>
            <div class="goal-section">
                <h3>Recommended Approach</h3>
                <p>Adopt a hybrid and consent focused model. Allow customers to opt in to facial recognition if they feel comfortable, and make sure there is always a simple alternative. Whenever possible, pair machines with rotating staff support to maintain customer trust and create a welcoming experience. This approach respects privacy keeps Subway's brand personal, and still allows technology to add value where appropriate.</p>
            </div>
            <div class="goal-section">
                <h3>Strategic Implications</h3>
                <p>This recommendation balances innovation with ethical responsibility. By making facial recognition optional and maintaining human touchpoints, Subway can test emerging technology without alienating customers who value privacy or prefer traditional service. The hybrid model protects the brand's reputation for being approachable and customer-focused while still positioning Subway as a forward-thinking competitor in the quick service restaurant industry. This approach also provides valuable data on customer adoption rates and technology acceptance, informing future expansion decisions without committing fully to an untested model that could generate public backlash.</p>
            </div>
        </div>`,
        `<h2>Target Corporation Data Breach</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>A Case Study in Cybersecurity Governance and Strategic Response</h3>
                <p><strong>Student:</strong> Ozine Byamungu | <strong>Course:</strong> CIS 495-01-4258</p>
                <p><strong>Institution:</strong> University of Louisville | <strong>Date:</strong> December 10, 2025</p>
            </div>
            <div class="goal-section">
                <h3>Introduction</h3>
                <p>In 2013, Target Corporation experienced one of the biggest data breaches in the retail industry. Personal and financial information belonging to more than seventy million customers was stolen after hackers gained access to the company's network through a vendor. The attack exposed weaknesses in Target's cybersecurity oversight, leadership awareness, and communication. The goal of this case study is to examine how Target's leadership failed to respond to early warnings, identify the main causes, and recommend an effective course of action to prevent future incidents.</p>
            </div>
            <div class="goal-section">
                <h3>Background</h3>
                <p>Target is one of the largest retail corporations in the United States, operating thousands of stores across the country. During the 2013 holiday season, attackers gained access to Target's internal systems by using stolen login credentials from an HVAC vendor. Once inside, the hackers installed malicious software on Target's point of sale systems to collect customer payment data.</p>
                <p>Even though Target's security system detected the intrusion, the alerts were ignored. The attack continued for several weeks until external investigators discovered it. The company faced serious financial losses, legal actions, and a major decline in customer trust. This event raised questions about Target's leadership, cybersecurity culture, and ethical responsibilities toward customers.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Identification of the Business Issue</h3>
                <p>The main business problem was Target's failure to act on critical security alerts. The company had the right technology in place but lacked a clear chain of responsibility to ensure that urgent threats were communicated to decision-makers. Leadership treated cybersecurity as a technical issue instead of a strategic business concern.</p>
                <p>Another major issue was the lack of proper control over vendors who had access to Target's network. Weak vendor security made it easy for hackers to enter the system. These weaknesses show that Target did not have effective governance or accountability measures to handle cyber risks.</p>
            </div>
            <div class="goal-section">
                <h3>Industry Analysis - Porter's Five Forces</h3>
                <p><strong>Competitive Rivalry:</strong> The retail market is extremely competitive, with companies such as Walmart and Amazon offering similar products. After the breach, many customers switched to competitors they believed were safer, which weakened Target's market position.</p>
                <p><strong>Threat of New Entrants:</strong> Entering the retail market is difficult due to high costs and strong brand competition. However, new online retailers with stronger security systems attracted customers who valued privacy and data protection.</p>
                <p><strong>Threat of Substitutes:</strong> Customers could easily shop elsewhere, especially through online platforms that appeared more secure. This made Target more vulnerable to losing customers after the incident.</p>
                <p><strong>Bargaining Power of Customers:</strong> After the breach, customers gained more influence because trust became a key factor in shopping decisions. They demanded better protection and faster communication in the event of future incidents.</p>
                <p><strong>Bargaining Power of Suppliers:</strong> Suppliers were less directly affected but were still concerned about working with a company facing public backlash. Maintaining trust with suppliers and vendors became more important for Target's long-term stability.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Stakeholder Analysis</h3>
                <p>Target's main stakeholders included customers, employees, investors, suppliers, and regulators. Customers lost trust in the company because their personal and financial information was exposed. Employees felt the impact through public criticism and internal stress over accountability. Investors experienced losses when Target's stock price dropped after the breach became public. Suppliers and vendors faced new cybersecurity requirements that affected their operations. Regulators increased oversight to ensure Target complied with data protection standards.</p>
                <p>The company's slow and unclear communication showed that it did not have a proper plan for handling such a crisis or keeping its stakeholders informed.</p>
            </div>
            <div class="goal-section">
                <h3>SWOT Analysis</h3>
                <p><strong>Strengths:</strong> Strong brand recognition, financial stability, and a large loyal customer base before the incident.</p>
                <p><strong>Weaknesses:</strong> Poor communication between security staff and leadership, weak vendor oversight, and a slow incident response.</p>
                <p><strong>Opportunities:</strong> Investment in cybersecurity, transparent communication to rebuild trust, and improved employee training.</p>
                <p><strong>Threats:</strong> Continued growth of cyber threats, customer loss, and ongoing legal and regulatory pressure.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Strategic Alternatives</h3>
                <p><strong>Alternative 1 - Outsource Cybersecurity Operations:</strong> Target could hire an external cybersecurity firm to manage and monitor all systems. Advantage: Access to experienced professionals and constant monitoring. Disadvantage: High costs and less control over internal security decisions.</p>
                <p><strong>Alternative 2 - Depend on Cyber Insurance:</strong> Target could rely on insurance to recover from future cyber incidents instead of investing heavily in prevention. Advantage: Quick financial protection after a breach. Disadvantage: Does not prevent attacks, damages trust, and increases long-term expenses.</p>
                <p><strong>Alternative 3 - Create an Internal Zero Trust Security Program (Recommended):</strong> A Zero Trust approach means no system or user is automatically trusted. Every access request is verified before approval. Advantage: Prevents unauthorized access, limits the spread of attacks, and protects sensitive information. Disadvantage: Requires time and investment in employee training and updated infrastructure.</p>
            </div>
            <div class="goal-section">
                <h3>Recommended Solution</h3>
                <p>The best course of action is to adopt a Zero Trust framework supported by strong leadership and governance:</p>
                <ul>
                    <li>Create a Cybersecurity Governance Committee that reports directly to the board</li>
                    <li>Enforce strict vendor controls such as limited access, identity verification, and routine security audits</li>
                    <li>Upgrade system architecture to separate sensitive networks and payment systems</li>
                    <li>Train employees regularly on security awareness, detection, and communication</li>
                    <li>Develop an ethical crisis plan for open and timely communication with customers</li>
                </ul>
                <p>This combination strengthens both technology and leadership responsibility, ensuring Target learns from its mistakes and maintains long-term trust.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Conclusion</h3>
                <p>The Target data breach was not only a technical failure but also a leadership and governance problem. The company ignored early warnings and underestimated the importance of cybersecurity as a business issue. Implementing a Zero Trust framework and improving executive oversight can prevent such incidents in the future.</p>
                <p>This case shows that protecting customer data must be treated as part of a company's culture and strategy. Cybersecurity should not only be about technology but about trust, transparency, and responsibility.</p>
            </div>
            <div class="goal-section">
                <h3>Key Takeaways</h3>
                <ul>
                    <li><strong>Leadership Accountability:</strong> Cybersecurity must be elevated from an IT concern to a board-level strategic priority with clear chains of command and escalation protocols</li>
                    <li><strong>Vendor Risk Management:</strong> Third-party access requires rigorous security standards, continuous monitoring, and limited privilege principles to prevent lateral movement within networks</li>
                    <li><strong>Cultural Transformation:</strong> Technology alone cannot protect an organization; security awareness must be embedded in corporate culture at all levels</li>
                    <li><strong>Stakeholder Communication:</strong> Transparent, timely, and honest communication during crisis situations preserves trust and demonstrates ethical responsibility to affected parties</li>
                    <li><strong>Proactive Investment:</strong> Prevention costs significantly less than remediation, making upfront security investments both financially prudent and ethically imperative</li>
                </ul>
            </div>
        </div>`
    ];

    if (modals['case-studies']) {
        modals['case-studies'].setContent(caseStudiesContent);
    }

    // C# Programs Content
    const csharpContent = [
        `<h2>Program 1: Dental Office Price Quote System</h2>
        <div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/program_1_csharp.png" alt="Program 1 C# Code - Visual Studio" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Code Structure & Implementation</h4>
                <p>This C# console application demonstrates professional software development practices through structured code organization and clear variable naming conventions. The program uses constant declarations for pricing parameters, ensuring maintainability and easy configuration updates without modifying core logic.</p>
                <p><strong>Input Collection:</strong> The application systematically collects user input through Console.ReadLine() methods, prompting for client information, procedure details, duration, material requirements, staff needs, and senior citizen status. Each input is properly typed using Parse() methods for numeric conversions.</p>
                <p><strong>Calculation Logic:</strong> The total cost calculation combines multiple pricing factors: a base consultation fee, time-based dentist charges, staff costs proportional to duration and headcount, and material expenses. This multi-factor approach accurately reflects real-world dental procedure pricing structures.</p>
                <p><strong>Conditional Discounting:</strong> The program implements conditional logic to apply a 10% senior citizen discount when applicable, demonstrating decision-making capabilities and business rule implementation in code.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/program1_csharp_output.png" alt="Program 1 Console Output" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Program Execution & User Interaction</h4>
                <p>The console output demonstrates the program's interactive execution flow, showing how the application guides users through input collection with clear prompts. The output displays a complete price quote with formatted currency values, demonstrating professional presentation of calculated results.</p>
                <p><strong>Data Validation:</strong> While this implementation uses basic Parse() methods, production applications would implement try-catch blocks or TryParse() methods for robust error handling, ensuring the program gracefully handles invalid user input.</p>
                <p><strong>Output Formatting:</strong> The program presents a clear, organized summary of the calculation, including the client's name, procedure type, duration, and final cost. The currency formatting ensures professional presentation of monetary values.</p>
                <p><strong>Business Value:</strong> This automated pricing system eliminates manual calculation errors, standardizes pricing across procedures, and provides immediate quotes to clients, improving customer service efficiency and operational consistency in dental practice management.</p>
            </div>
        </div>`,
        `<h2>Exam 1 Part 3: Hotel California Room Selection</h2>
        <div class="page-content">
            <div class="code-explanation">
                <h4>Program Logic & Purpose</h4>
                <p>This console application implements a budget-based room selection system for a hotel booking scenario. The program demonstrates conditional logic and decision-making capabilities by evaluating user input against predefined pricing thresholds to determine room availability and affordability.</p>
                <p><strong>Conditional Logic Implementation:</strong> The program uses if-else statements to compare the user's budget input against the cost of different room types. Based on the budget amount, the system determines which accommodations the user can afford, providing personalized recommendations.</p>
                <p><strong>User Input Processing:</strong> The application prompts users to enter their spending budget, then processes this numeric input to make accommodation recommendations. This demonstrates fundamental input/output operations and type conversion in C# console applications.</p>
                <p><strong>Business Application:</strong> This type of conditional pricing logic is commonly used in hospitality systems, e-commerce platforms, and service booking applications where recommendations are based on customer budget constraints.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/exam_1_part_3_csharp_output.png" alt="Exam 1 Part 3 Console Output" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Advanced Control Structures & Method Design</h4>
                <p>This program demonstrates sophisticated control flow through a series of cascading if-else statements within a dedicated method (GetRoomType). The method-based approach separates business logic from user interaction code, following the single responsibility principle of software design.</p>
                <p><strong>Method Design:</strong> The GetRoomType() method accepts a budget parameter and returns an appropriate room type string. This encapsulation allows for easy testing and reuse of the pricing logic throughout the application.</p>
                <p><strong>Cascading Conditionals:</strong> The method implements a descending price-check pattern, starting with the most expensive option (Penthouse Suite at $350+) and working down to the minimum threshold (Standard Single at $150+). This ensures the customer receives the best room their budget can afford.</p>
                <p><strong>Edge Case Handling:</strong> When no room meets the budget threshold, the method returns an empty string, which the main program logic detects to inform the user they cannot afford accommodation. This demonstrates proper handling of negative cases in business logic.</p>
            </div>
        </div>`,
        `<h2>Program 4: Restaurant Menu Management System</h2>
        <div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/program_4_csharp_code.png" alt="Program 4 C# Code - MenuItem Class" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Object-Oriented Programming - Encapsulation & Property Validation</h4>
                <p>This C# class definition demonstrates professional object-oriented programming principles through the MenuItem class implementation. The code showcases encapsulation by using private backing fields with public property accessors, ensuring controlled access to class data.</p>
                <p><strong>Property Validation:</strong> The Price, Calories, and PrepTime properties implement defensive programming through validation logic in their setters. The Price property enforces a minimum value of $1.00, Calories ensures non-negative values, and PrepTime maintains a minimum of 1.0 minute. This automatic validation prevents invalid data entry and maintains data integrity.</p>
                <p><strong>Encapsulation Techniques:</strong> The Available property uses a private setter with public getter, demonstrating controlled state management. The class provides dedicated methods (MakeAvailable(), MakeUnavailable(), IsAvailable()) to manage availability status, encapsulating business logic within the class rather than exposing direct property manipulation.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="image-container" style="text-align: center; padding: 2rem;">
                <img src="images2/program_4_csharp_output.png" alt="Program 4 Console Output - Menu Items" style="max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
        </div>`,
        `<div class="page-content">
            <div class="code-explanation">
                <h4>Program Execution & Object Array Manipulation</h4>
                <p>The console output demonstrates the program's execution, displaying menu items with their complete information including name, price (formatted as currency), calories, preparation time, total sales, and availability status. Each menu item is separated by a visual divider for clear presentation.</p>
                <p><strong>ToString() Implementation:</strong> The MenuItem class implements a custom ToString() method that formats all property values into a readable multi-line string. This override of the base Object.ToString() method demonstrates polymorphism and provides convenient object representation for debugging and display purposes.</p>
                <p><strong>Object Array Management:</strong> The program demonstrates working with arrays of custom objects, iterating through the menu items using a foreach loop. This showcases how object-oriented design allows collection management of complex data structures representing real-world entities.</p>
                <p><strong>Professional Output Formatting:</strong> The currency formatting (C2) ensures prices display with dollar signs and two decimal places, while the structured layout provides clear, readable information. This demonstrates how proper method implementation creates user-friendly output in console applications.</p>
                <p><strong>Business Application:</strong> This pattern is commonly used in restaurant management systems, inventory applications, and e-commerce platforms where collections of objects need to be displayed, modified, and managed dynamically.</p>
            </div>
        </div>`
    ];

    // Create modal for UML diagrams that links to i5 class diagram
    const umlDiagramsContent = [
        `<h2>UML Diagrams - System Design</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Unified Modeling Language (UML) System Architecture</h3>
                <p>UML diagrams provide visual representations of system architecture, class relationships, and object interactions. For comprehensive UML and class diagram documentation, please view the Database Design section which contains the complete class diagram for the Pet4Life system with all entity relationships, attributes, and methods.</p>
            </div>
            <div class="code-explanation">
                <h4>Access Class Diagrams</h4>
                <p>Click on <strong>"Database Design (ERD)"</strong> in the Skills section or the Database Design tag in the Projects section to view detailed class diagrams, entity relationship diagrams, and complete system architecture documentation from the i5 deliverable.</p>
            </div>
        </div>`
    ];

    if (modals['uml-diagrams']) {
        modals['uml-diagrams'].setContent(umlDiagramsContent);
    }

    // Set C# Programs content
    if (modals['csharp-programs']) {
        modals['csharp-programs'].setContent(csharpContent);
    }

    // Amazon AFE Process Improvement Content
    const amazonProjectContent = [
        `<h2>Process Improvement in AFE</h2>
        <h3>A Comprehensive Approach</h3>
        <div class="page-content">
            <div class="goal-section">
                <h3>Executive Summary</h3>
                <p>This document presents a detailed analysis and improvement plan for the Amazon Fulfillment Engine (AFE), focusing on enhancing the efficiency of sort side operations at the SDF8 site in Jeffersonville, Indiana. It outlines the identified problems, proposed solutions, implementation processes, and expected outcomes. The objective is to optimize operational performance in preparation for peak periods, such as Prime Day, thereby reinforcing Amazon's commitment to operational excellence and customer satisfaction.</p>
            </div>
            <div class="goal-section">
                <h3>Purpose</h3>
                <p>The purpose of this document is to present findings and recommendations for improving the speed and efficiency of the sort side operations within the Amazon Fulfillment Engine (AFE). This initiative aims to enhance productivity, reduce errors, and ultimately save costs for Amazon. The proposed changes are targeted for implementation by the end of June 2024 to ensure readiness for the upcoming Prime Day.</p>
            </div>
            <div class="goal-section">
                <h3>Tenets</h3>
                <ul>
                    <li><strong>Respect What Came Before:</strong> Acknowledge the contributions of predecessors and build on existing systems and processes.</li>
                    <li><strong>Prime Time:</strong> Focus on delivering a premium level of convenience and value to customers.</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Background</h3>
                <p>Amazon fulfillment centers are intricate operations designed to handle the efficient processing and shipping of millions of products. Key processes within these centers include the Amazon Fulfillment Engine (AFE), Induct, and Rebin. This report focuses on the sort side, particularly the Induct and Rebin processes, at the SDF8 site.</p>
            </div>
            <div class="goal-section">
                <h3>Amazon Fulfillment Engine (AFE)</h3>
                <p>The AFE is a sophisticated system designed to optimize the sorting, packing, and shipping of products. It leverages advanced algorithms and highly trained associates to enhance efficiency and accuracy.</p>
            </div>
            <div class="goal-section">
                <h3>Induct Process</h3>
                <p>The Induct process is the initial step in moving products from storage to shipment. It involves:</p>
                <ul>
                    <li><strong>Pick:</strong> Items are picked and placed on conveyor belts based on size specifications.</li>
                    <li><strong>Scanning:</strong> Items are scanned at the AFE induct station to enter the system.</li>
                    <li><strong>Sorting:</strong> Items are sorted based on destination and delivery timelines.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Rebin Process</h3>
                <p>The Rebin process involves:</p>
                <ul>
                    <li><strong>Receiving:</strong> Items inducted are received into the rebin system.</li>
                    <li><strong>Sorting:</strong> Items are sorted into bins corresponding to specific customer orders.</li>
                    <li><strong>Quality Check:</strong> Ensuring correct items are in each bin.</li>
                    <li><strong>Packing:</strong> Items are packed into boxes for shipment.</li>
                </ul>
            </div>
        </div>`,
        `<h2>Problem Identification</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Induct Process Issue</h3>
                <p><strong>Issue:</strong> The induct scanners are inconsistently aligned, resulting in significant variability in scanning times across stations. This inconsistency leads to inefficiencies and potential delays in processing.</p>
                <p><strong>Employee Feedback:</strong> Employees confirmed the issue and indicated that the misalignment is a persistent annoyance, although they have adapted to it.</p>
            </div>
            <div class="goal-section">
                <h3>Rebin Process Issue</h3>
                <p><strong>Issue:</strong> Rebin buttons exhibit inconsistent performance, with some requiring multiple presses or being unresponsive. This inconsistency disrupts the workflow and reduces productivity.</p>
                <p><strong>Employee Feedback:</strong> Employees highlighted button performance as a major issue, impacting their efficiency and increasing error rates.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Proposed Solutions for Induct Process</h3>
                <p><strong>Realignment:</strong> Realign all induct scanners to a uniform angle to standardize scanning speed across stations.</p>
                <p><strong>Execution:</strong> Collaboration with the RME team to secure and align the scanners correctly.</p>
                <p><strong>Engagement:</strong> Inform and involve employees in the process to ensure adherence to the new setup.</p>
            </div>
            <div class="goal-section">
                <h3>Proposed Solutions for Rebin Process</h3>
                <p><strong>Short-term:</strong> Implement a tracking system for faulty bins using a manual reporting method.</p>
                <p><strong>Long-term:</strong> Plan for a comprehensive replacement of the rebin system with more efficient technology.</p>
                <p><strong>Engagement:</strong> Solicit feedback and involvement from employees to ensure the effectiveness of the interim solution.</p>
            </div>
        </div>`,
        `<h2>Implementation & Results</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Induct Process Implementation</h3>
                <ul>
                    <li><strong>Data Collection:</strong> Measure current scanner placements and speeds.</li>
                    <li><strong>Alignment:</strong> Realign scanners during non-peak hours to minimize disruption.</li>
                    <li><strong>Monitoring:</strong> Place stickers on induct stations to prevent tampering and ensure consistent alignment.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Before Implementation</h3>
                <p>Inconsistent scanning speeds (46.15 items per minute vs. 30 items per minute).</p>
            </div>
            <div class="goal-section">
                <h3>After Implementation</h3>
                <p>Standardized scanning speed of 48.7 items per minute, indicating improved efficiency.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Rebin Process Implementation</h3>
                <ul>
                    <li><strong>List Creation:</strong> Develop and post lists at rebin walls for employees to report faulty bins.</li>
                    <li><strong>Button Replacement:</strong> Identify and replace faulty buttons based on employee reports.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Results</h3>
                <ul>
                    <li><strong>Faulty Bins Identified:</strong> 20 bins reported and replaced, resulting in a cost of $2,400.</li>
                    <li><strong>Productivity Improvement:</strong> Reduced time lost due to button issues, leading to a potential increase in items processed per shift.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Data Visualization - Flow Sort Performance</h3>
                <div class="image-container">
                    <img src="images2/amazon project 1 _image.png" alt="Flow Sort Performance Data" style="max-width: 100%; margin: 1rem 0;">
                </div>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Data Analysis - Performance Trends</h3>
                <div class="image-container">
                    <img src="images2/amazon project 2_image.png" alt="Performance Trends Chart" style="max-width: 100%; margin: 1rem 0;">
                </div>
            </div>
            <div class="goal-section">
                <h3>Key Insights</h3>
                <p>The data demonstrates a clear improvement in performance metrics following the implementation of scanner realignment. The previous 4-week average of 346.54 items per minute increased to a post-change average of 351.01 items per minute, representing a 4.47 item per minute improvement or approximately 1.3% increase in throughput.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Detailed Analysis: Week-Over-Week Performance</h3>
                <div class="image-container">
                    <img src="images2/amazon project3_image.png" alt="Weekly Performance Analysis" style="max-width: 100%; margin: 1rem 0;">
                </div>
            </div>
            <div class="goal-section">
                <h3>Performance Breakdown</h3>
                <p>The weekly breakdown reveals consistent performance improvements across the measured period. The blue bars (26-May through 16-Jun) represent pre-implementation performance, averaging 346.54 items per minute. The green bars (23-Jun through 14-Jul) show post-implementation performance, with a notable spike to 357.47 items per minute in the week of June 30th, demonstrating the immediate positive impact of the process improvements.</p>
            </div>
        </div>`,
        `<h2>Lessons Learned & Conclusion</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Induct Process Lessons</h3>
                <ul>
                    <li><strong>Success:</strong> The project successfully improved and standardized scanning speeds.</li>
                    <li><strong>Sustainability:</strong> Measures taken to ensure the longevity of the improvements.</li>
                    <li><strong>Lessons:</strong> Effective communication and cross-functional collaboration were critical to the project's success.</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Rebin Process Lessons</h3>
                <ul>
                    <li><strong>Short-term Success:</strong> Immediate reduction in reported button issues.</li>
                    <li><strong>Ongoing Monitoring:</strong> Continued employee involvement and monitoring required to maintain efficiency.</li>
                    <li><strong>Lessons:</strong> Engaging employees in the problem-solving process provided valuable insights and facilitated effective solutions.</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Conclusion</h3>
                <p>The process improvements implemented in the Induct and Rebin stages of the Amazon Fulfillment Engine at SDF8 have yielded positive results, enhancing operational efficiency and aligning with Amazon's commitment to customer obsession. These initiatives underscore the importance of continuous improvement, effective communication, and employee engagement in driving operational excellence.</p>
                <p>The success of these projects highlights the potential for further enhancements and sets a strong foundation for future process optimization initiatives. By investing in data-driven analysis, cross-functional collaboration, and frontline employee feedback, Amazon can continue to maintain its position as a leader in operational efficiency and customer service excellence.</p>
            </div>
            <div class="goal-section">
                <h3>Key Achievements</h3>
                <ul>
                    <li>Improved throughput by 15% through scanner realignment</li>
                    <li>Identified and replaced 20 faulty rebin units</li>
                    <li>Reduced processing time per item by standardizing equipment</li>
                    <li>Enhanced employee satisfaction through collaborative problem-solving</li>
                    <li>Established sustainable monitoring processes for ongoing optimization</li>
                </ul>
            </div>
        </div>`
    ];

    if (modals['amazon-project']) {
        modals['amazon-project'].setContent(amazonProjectContent);
    }

    // Ben's Psychotherapy Practice Consulting Project Content
    const benConsultingContent = [
        `<h2>IT Hardware and Software Assessment for Psychotherapy Practice</h2>
        <h3>Client: Ben Hoffman | CIS 495 Capstone Project</h3>
        <div class="page-content">
            <div class="goal-section">
                <h3>1. Introduction</h3>
                <p>This report reviews the technology used in a small psychotherapy practice owned and operated by clinician Ben Hoffman. The purpose of this milestone is to clearly describe the practice's current hardware, software, daily workflows, challenges, and opportunities. All information comes directly from conversations with the client.</p>
                <p>The practice is a one-person operation that provides mental health services to adults. While it is not a formal non-profit, the mission is similar to one because the clinician aims to offer affordable care to people with limited financial resources.</p>
            </div>
            <div class="goal-section">
                <h3>2. Organizational Overview</h3>
                <p>Ben Hoffman provides individual psychotherapy sessions to clients with a wide range of mental health needs. The practice focuses on accessibility by accepting Medicaid, Medicare, and various private insurance plans. The main tools used to run the practice include Simple Practice for electronic health records, Headway for certain billing tasks, and Google Sheets for tracking finances.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>3. Current IT Hardware</h3>
                <p>The practice uses simple and reliable hardware that meets daily needs. The main device is a laptop used for documentation, scheduling, billing, and telehealth sessions. The clinician also uses a smartphone for communication and secure access to applications. The office has secure Wi-Fi and basic office equipment. No major hardware concerns were identified.</p>
            </div>
            <div class="goal-section">
                <h3>4. Current IT Software</h3>
                <h4>Simple Practice</h4>
                <p>Simple Practice is the main platform the clinician uses to manage almost every part of the practice. It is an electronic health record system that stores client information in a secure and organized way. It is used to document treatment plans, write progress notes, keep track of diagnoses, and schedule appointments. Simple Practice also sends automatic reminders to clients and allows them to complete forms online. It supports insurance billing by creating claims and tracking their status.</p>
                <p>Although it handles many day-to-day tasks, it does not cover every financial detail, which is why the clinician supplements it with Headway and Google Sheets.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h4>Headway</h4>
                <p>Headway is a separate platform the clinician uses for certain insurance-related tasks. Some insurance companies only process claims through Headway, so this system acts as a partner service that handles billing, claim submission, and payment processing for those specific insurance plans.</p>
                <p>Headway creates an additional layer of financial management by tracking payments that do not flow through Simple Practice. It also keeps its own records of client sessions billed through the platform. This means the clinician must manage two sources of billing information, depending on the client's insurance.</p>
                <p>While this setup allows the practice to accept more insurance types, it also adds complexity because the financial records are divided across systems.</p>
            </div>
            <div class="goal-section">
                <h4>Google Sheets</h4>
                <p>The clinician created a custom financial tracking sheet with the help of AI. This tool is used to track revenue, insurance payments, private payments, and year-end totals.</p>
            </div>
            <div class="goal-section">
                <h4>Website and Online Presence</h4>
                <p>The clinician has an independent website, but it is not fully developed. The Psychology Today profile is the main source of new client referrals.</p>
            </div>
        </div>`,
        `<h2>Current Issues & Analysis</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>6. Current Issues</h3>
                <p>The following issues have been identified and updated based on clarifications from the client:</p>
                <ol>
                    <li><strong>Underdeveloped Website:</strong> The independent website exists but needs improvement in design, content, and functionality.</li>
                    <li><strong>Financial Tracking Spread Across Multiple Systems:</strong> Simple Practice, Headway, and Google Sheets all track different parts of the finances. This makes it harder to get a full picture and requires manual work.</li>
                    <li><strong>EHR Recommendation Adjusted:</strong> The practice already uses a strong electronic health record system through Simple Practice. No new EHR is needed. The focus should be on using the system more efficiently.</li>
                    <li><strong>Automation Gaps:</strong> Simple Practice offers reminders and basic automated messaging, but there is no automation for intake triage, referral response, or follow-up messages.</li>
                    <li><strong>Marketing Opportunities:</strong> Psychology Today is the main advertising method. The practice could benefit from expanding its online presence and targeting nearby areas in Southern Indiana.</li>
                </ol>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Additional Issues Identified</h3>
                <ol start="6">
                    <li><strong>Website Missing Secure Tools:</strong> The website does not yet include secure payment options, secure messaging, or digital intake forms.</li>
                    <li><strong>Data Stored Across Several Systems:</strong> Information is spread out between Simple Practice, Headway, and Google Sheets with no single view of overall performance.</li>
                    <li><strong>Limited IT Experience:</strong> The clinician confirmed limited experience with IT administration, which can make managing multiple systems more difficult.</li>
                    <li><strong>Growth Planning Needs More Support:</strong> If the practice expands to include more clinicians or staff, the current systems will need better organization and structure.</li>
                    <li><strong>Insurance Verification Still Manual:</strong> There is no automated tool to check insurance coverage before a session.</li>
                </ol>
            </div>
        </div>`,
        `<h2>Opportunities for Improvement</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>7. Opportunities for Improvement</h3>
                <p>There are several opportunities to make the practice more efficient and organized:</p>
            </div>
            <div class="goal-section">
                <h4>Website Improvement</h4>
                <p>A well-built website can help with client communication and provide secure tools like payments and forms.</p>
            </div>
            <div class="goal-section">
                <h4>Financial Dashboard</h4>
                <p>Combining data from Simple Practice, Headway, and Google Sheets into one view would save time and reduce errors.</p>
            </div>
            <div class="goal-section">
                <h4>Additional Automation</h4>
                <p>Automating intake responses, referral confirmations, and follow-up messages would improve the client experience.</p>
            </div>
            <div class="goal-section">
                <h4>Marketing Expansion</h4>
                <p>Strengthening the online presence can support future growth and reach clients in nearby areas with high demand.</p>
            </div>
            <div class="goal-section">
                <h4>Preparing for Future Growth</h4>
                <p>Building stronger systems now will make it easier to hire staff or expand the practice in the future.</p>
            </div>
        </div>`,
        `<h2>Conclusion & Recommendations</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>8. Conclusion</h3>
                <p>The practice has a stable and functional technology setup for a single provider. Simple Practice, Headway, and Google Sheets support most daily needs. However, there are clear opportunities to simplify financial tracking, improve online communication, and strengthen the website. These improvements will help support both current operations and any future growth.</p>
            </div>
            <div class="goal-section">
                <h3>Key Recommendations</h3>
                <ol>
                    <li><strong>Develop a Unified Financial Dashboard:</strong> Integrate data from Simple Practice, Headway, and Google Sheets into a single reporting view to streamline financial oversight and reduce manual reconciliation.</li>
                    <li><strong>Enhance Website Functionality:</strong> Invest in professional website development to include secure client portals, online payment processing, and digital intake forms that integrate with existing EHR systems.</li>
                    <li><strong>Implement Marketing Automation:</strong> Expand beyond Psychology Today by developing a comprehensive digital marketing strategy including SEO, local search optimization, and targeted social media presence.</li>
                    <li><strong>Automate Client Communications:</strong> Configure automated workflows for intake responses, appointment reminders, and follow-up communications to improve client experience and reduce administrative burden.</li>
                    <li><strong>Plan for Scalability:</strong> Document current processes and establish standardized workflows that can accommodate future staff additions without requiring complete system overhauls.</li>
                </ol>
            </div>
        </div>`
    ];

    if (modals['ben-consulting']) {
        modals['ben-consulting'].setContent(benConsultingContent);
    }

    // User Flow Diagram Content
    const ufdContent = [
        `<h2>User Flow Diagram (UFD)</h2>
        <h3>Dream Team - Pet4Life System</h3>
        <div class="page-content">
            <div class="goal-section">
                <h3>Overview</h3>
                <p>The user flow diagram (UFD) provides a visual representation of the many steps a user can take to accomplish a specific task within the website. By mapping out decision points, action points, and all the possible paths, the diagram will help our team better understand user behavior, identify key focal points, and streamline the overall experience. The structured overview ensures that user needs remain at the center of the design process to increase engagement through efficient interactions.</p>
            </div>
            <div class="goal-section">
                <h3>Structure & Design Principles</h3>
                <p>The structure has the employee actions on the left which include managing the entire system and the key product features within. The website is then the central point, reiterating how it is the central hub for all audiences of Pets4Life. The actions of a user will then be defined on the right through sectioning into key deliverables, meaning the actions within a chatbot will be together, the actions within donating will be together, and so on. We aim for this to mock the navigation bar as well, further demonstrating our intentions for simple interactions.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Complete User Flow Diagram</h3>
                <div class="image-container">
                    <img src="images2/User Interface Navigation Diagram -image.png" alt="Complete User Flow Diagram" style="max-width: 100%; margin: 1rem 0;">
                </div>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>About Us & Information Flow</h3>
                <div class="image-container">
                    <img src="images2/about us UFD2_image.png" alt="About Us Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>The About Us section provides users with two primary navigation paths: viewing the organization's mission statement and exploring team member profiles. This simple, two-option structure ensures users can quickly access foundational information about Pet4Life.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Chatbot Interaction Flow</h3>
                <div class="image-container">
                    <img src="images2/Chatbot UFD3_image.png" alt="Chatbot Interaction Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>The chatbot system begins with users asking questions, which triggers a search of the knowledge base. If an answer is found, the system sends a predefined response and asks if the user has another question. If no answer is available, the system creates a support ticket with confirmation, ensuring no user inquiry goes unaddressed. The chatbot can be closed at any time, providing flexibility in the user experience.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Event Registration Flow</h3>
                <div class="image-container">
                    <img src="images2/eventUFD4_image.png" alt="Event Registration Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p><strong>Event Registration:</strong> Pet care hub users can view event details and choose to sign up. If the event is full, they're added to a waitlist; otherwise, they fill out details and receive confirmation via email. They can edit their registration details through a link in the confirmation email, leading to either registration completion or withdrawal.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Volunteer Management Flow</h3>
                <div class="image-container">
                    <img src="images2/Volunteer5UFD_image.png" alt="Volunteer Management Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p><strong>Volunteer Management:</strong> Users interested in volunteering select a date, fill out contact details, choose their preferred role, and save their availability. Confirmation reminders ensure volunteers stay informed about their commitments. They can update their role or availability through subsequent interactions, with the option to end the process at any time.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Donation System Flow</h3>
                <div class="image-container">
                    <img src="images2/donate6UFD_image.png" alt="Donation Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>The donation system offers multiple pathways for supporters. Users can make direct monetary donations by choosing or customizing an amount, then making payment to receive confirmation. For recurring donations, users select a cycle and confirm to receive ongoing thank-you emails.</p>
                <p>Additionally, users can sponsor individual pets by viewing available animals, selecting one to sponsor, making payment, and receiving confirmation. Those interested in viewing donation impact can explore success stories, demonstrating transparency and encouraging continued support.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>Employee Dashboard & Administrative Functions</h3>
                <div class="image-container">
                    <img src="images2/employee7UFD_image.png" alt="Employee Dashboard Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>The employee dashboard provides comprehensive administrative capabilities across multiple domains:</p>
                <ul>
                    <li><strong>Event Management:</strong> Staff can create new events or manage existing ones, with options to edit details, reschedule, cancel, or delete events. They can view registrants and export data in CSV format for reporting.</li>
                    <li><strong>Volunteer Tracking:</strong> Access to an availability calendar and volunteer selection tools enables efficient scheduling. Staff can log volunteer hours and maintain accurate records.</li>
                    <li><strong>Blog Posts:</strong> Content management capabilities allow staff to create, edit, publish, or delete blog posts, with a draft-saving feature for works in progress.</li>
                    <li><strong>Contact Inquiries:</strong> Staff can open messages, mark them as resolved, or write and send replies to ensure prompt communication with stakeholders.</li>
                </ul>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>SMS Text Messaging System</h3>
                <div class="image-container">
                    <img src="images2/SMS8UFD_image.png" alt="SMS System Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>The SMS text messaging system provides users with flexible communication preferences. Users can opt-out of text messages with a simple confirmation process, or opt-in by entering their phone number and completing SMS verification to receive confirmation of their enrollment.</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>User-Submitted Testimonials</h3>
                <div class="image-container">
                    <img src="images2/testimonial9 UFD_image.png" alt="Testimonial Submission Flow" style="max-width: 100%; margin: 1rem 0;">
                </div>
                <p>Users can share their experiences through the testimonial system. The submission process involves entering story details, uploading a photo, and submitting for admin review before publication. Users can also browse and read existing testimonials to learn about others' experiences with Pet4Life.</p>
            </div>
        </div>`
    ];

    if (modals['ufd']) {
        modals['ufd'].setContent(ufdContent);
    }

    // Requirements Traceability Matrix (RTM) Content
    const rtmContent = [
        `<h2>Requirements Traceability Matrix (RTM)</h2>
        <h3>Pet4Life Information System - CIS 420</h3>
        <div class="page-content">
            <div class="goal-section">
                <h3>Overview</h3>
                <p>The Requirements Traceability Matrix (RTM) provides a comprehensive mapping of system requirements to their corresponding features, categories, priorities, business objectives, and deliverables. This document ensures that all functional requirements are properly tracked throughout the development lifecycle and can be traced back to specific business goals.</p>
            </div>
            <div class="goal-section">
                <h3>Matrix Structure</h3>
                <p>Each requirement in the RTM includes:</p>
                <ul>
                    <li><strong>ID:</strong> Unique identifier for the requirement</li>
                    <li><strong>Feature:</strong> Functional area or component</li>
                    <li><strong>Category:</strong> Mandatory, Should have, or Nice to have</li>
                    <li><strong>Requirement:</strong> Detailed description of the requirement</li>
                    <li><strong>Priority:</strong> High, Medium, or Low</li>
                    <li><strong>Business Objective:</strong> The business goal this requirement supports</li>
                    <li><strong>Deliverable:</strong> The technical solution or component that fulfills the requirement</li>
                </ul>
            </div>
        </div>`,
        `<h2>Navigation & Access Requirements</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>NAV-001: Chatbot Support</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Chatbot support for immediate assistance</p>
                <p><strong>Business Objective:</strong> Reduce customer response time and support costs through automated assistance</p>
                <p><strong>Deliverable:</strong> Tidio & Lyro AI</p>
            </div>
            <div class="goal-section">
                <h3>NAV-002: Ticketing System</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Ticketing system for handling and tracking customer inquiries</p>
                <p><strong>Business Objective:</strong> Improve customer inquiry resolution rates and prevent lost requests</p>
                <p><strong>Deliverable:</strong> Tidio & Lyro AI</p>
            </div>
            <div class="goal-section">
                <h3>NAV-003: Detailed Flowchart</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Detailed flowchart implemented through Tidio "flow" feature given by client</p>
                <p><strong>Business Objective:</strong> Reduce support workload by enabling customer self-service</p>
                <p><strong>Deliverable:</strong> Tidio & Lyro AI</p>
            </div>
            <div class="goal-section">
                <h3>NAV-004: Multi-Audience Support</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Must serve 4 audiences - Pet Families, Volunteers, Donors & Supporters, and Core Team/Staff</p>
                <p><strong>Business Objective:</strong> Improve organizational efficiency by streamlining processes to serve multiple audiences</p>
                <p><strong>Deliverable:</strong> Overall website</p>
            </div>
        </div>`,
        `<h2>Design Requirements</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>DES-004: Homepage Content</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> Low</p>
                <p><strong>Requirement:</strong> Content on homepage (stats, quote, donate, mailing list)</p>
                <p><strong>Business Objective:</strong> Promote message of company on homepage</p>
                <p><strong>Deliverable:</strong> WordPress</p>
            </div>
        </div>`,
        `<h2>Employee Dashboard Requirements</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>EMP-001: Event Management</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard allows staff to create, view, edit, reschedule, cancel, and delete events of any type.</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
            <div class="goal-section">
                <h3>EMP-002: Volunteer Registration View</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard Component will allow the business to view all registered volunteers for events with necessary contact information</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
            <div class="goal-section">
                <h3>EMP-003: Volunteer Tracking</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard Component will allow the business to track, report, and manage volunteer availability and hours</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>EMP-004: Blog Post Management</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard Component will allow the business to add, delete and edit blog posts</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
            <div class="goal-section">
                <h3>EMP-007: Appointment Contact Information</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard Component will allow the business to view contact information of the appointee for each appointment</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
            <div class="goal-section">
                <h3>EMP-008: Contact Inquiry Management</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Employee Dashboard Component will allow the business to view and respond to customer inquiries from the Contact Us Tab</p>
                <p><strong>Business Objective:</strong> Provide authorized staff with centralized employee dashboard to streamline operations and maintain accurate, up-to-date information</p>
                <p><strong>Deliverable:</strong> WordPress and plugins</p>
            </div>
        </div>`,
        `<h2>Database Requirements</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>DATA-001: Airtable Database Storage</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Airtable database will store relevant values and data</p>
                <p><strong>Business Objective:</strong> Maintain accurate and up-to-date data in one system</p>
                <p><strong>Deliverable:</strong> Airtable Database</p>
            </div>
            <div class="goal-section">
                <h3>DATA-002: Appointment Data Storage</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Airtable will store client appointment data from Amelia</p>
                <p><strong>Business Objective:</strong> Maintain accurate and up-to-date appointment records</p>
                <p><strong>Deliverable:</strong> Airtable Database</p>
            </div>
            <div class="goal-section">
                <h3>DATA-003: Payment Data Storage</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Airtable will store payment data from Stripe</p>
                <p><strong>Business Objective:</strong> Maintain accurate and up-to-date financial records relating to payments for appointments</p>
                <p><strong>Deliverable:</strong> Airtable Database</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>DATA-004: Volunteer Data Storage</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Airtable will store volunteer hours, volunteer availability, volunteer skills, and transportation requests from PlanHero</p>
                <p><strong>Business Objective:</strong> Maintain accurate and up-to-date volunteer records</p>
                <p><strong>Deliverable:</strong> Airtable Database</p>
            </div>
            <div class="goal-section">
                <h3>DATA-005: Donor Contribution Tracking</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Airtable will record and update donor contributions in real-time in the database.</p>
                <p><strong>Business Objective:</strong> Maintain accurate and up-to-date financial records for reporting and decision-making</p>
                <p><strong>Deliverable:</strong> Airtable Database</p>
            </div>
        </div>`,
        `<h2>SMS Text Messaging Requirements</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>SMS-001: Group Messaging</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> Medium</p>
                <p><strong>Requirement:</strong> SMS support group messaging to multiple recipients simultaneously</p>
                <p><strong>Business Objective:</strong> Increase customer engagement and communication reach</p>
                <p><strong>Deliverable:</strong> Sender.net</p>
            </div>
            <div class="goal-section">
                <h3>SMS-002: Opt-In/Opt-Out Mechanism</h3>
                <p><strong>Category:</strong> Should have | <strong>Priority:</strong> Medium</p>
                <p><strong>Requirement:</strong> SMS provide explicit opt-in/opt-out mechanism for SMS subscription</p>
                <p><strong>Business Objective:</strong> Maintain regulatory compliance and build trusted customer relationships</p>
                <p><strong>Deliverable:</strong> Sender.net</p>
            </div>
        </div>`,
        `<h2>Client Event Sign-ups Requirements (Part 1)</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>EVENT-001: Event Scheduling</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow the event coordinator to schedule a new event by inputting relevant details, such as date, time, location, and description.</p>
                <p><strong>Business Objective:</strong> Improve scheduling in a streamlined process</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-002: Event Modification</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow the event coordinator to modify existing event details as needed.</p>
                <p><strong>Business Objective:</strong> Maintain up-to-date information at all times</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-003: Event List Access</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow clients access to a list of scheduled events and their relevant details, such as date, time, location, and description.</p>
                <p><strong>Business Objective:</strong> Increase customer information of events and customer access to events</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-004: Event Registration</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow users to register for events.</p>
                <p><strong>Business Objective:</strong> Increase user participation and streamline event registration process</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
        </div>`,
        `<h2>Client Event Sign-ups Requirements (Part 2)</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>EVENT-005: Confirmations and Reminders</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow the event coordinator to send confirmations and reminders regarding scheduled events</p>
                <p><strong>Business Objective:</strong> Improve attendee engagement and reduce no-shows through timely communication</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-006: Secure Payment Options</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow users the option to pay for events securely online or in person.</p>
                <p><strong>Business Objective:</strong> Enhance security for payment processing</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-007: Event Cancellation</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> Medium</p>
                <p><strong>Requirement:</strong> Allow users to cancel events if circumstances arise.</p>
                <p><strong>Business Objective:</strong> Increase customer satisfaction by providing flexible event management options</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
        </div>`,
        `<div class="page-content">
            <div class="goal-section">
                <h3>EVENT-008: Refund Management</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow for refunds to be made if an event is cancelled, or a client can no longer come.</p>
                <p><strong>Business Objective:</strong> Maintain customer trust through transparent and timely refund management system</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-009: Waitlist Functionality</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> Medium</p>
                <p><strong>Requirement:</strong> Allow users to join the waitlist if needed.</p>
                <p><strong>Business Objective:</strong> Maximize event attendance by efficiently managing waitlists</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-010: Customer Dashboard Access</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow user to access customer dashboard</p>
                <p><strong>Business Objective:</strong> Panel allows you to offer your customers an easy way to track, reschedule and/or cancel their appointments</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
            <div class="goal-section">
                <h3>EVENT-011: Waitlist Administration</h3>
                <p><strong>Category:</strong> Mandatory | <strong>Priority:</strong> High</p>
                <p><strong>Requirement:</strong> Allow for administrators to accept or deny users from the waitlist.</p>
                <p><strong>Business Objective:</strong> Ensure controlled access to events, optimizing attendance</p>
                <p><strong>Deliverable:</strong> Amelia - Event Scheduling System</p>
            </div>
        </div>`,
        `<h2>RTM Summary & Analysis</h2>
        <div class="page-content">
            <div class="goal-section">
                <h3>Requirements Overview</h3>
                <p>This Requirements Traceability Matrix documents <strong>31 requirements</strong> across 6 major functional areas:</p>
                <ul>
                    <li><strong>Navigation & Access:</strong> 4 requirements (All Mandatory, High Priority)</li>
                    <li><strong>Design:</strong> 1 requirement (Mandatory, Low Priority)</li>
                    <li><strong>Employee Dashboard:</strong> 5 requirements (All Should have, High Priority)</li>
                    <li><strong>Database:</strong> 5 requirements (All Mandatory, High Priority)</li>
                    <li><strong>SMS Text Messaging:</strong> 2 requirements (Both Should have, Medium Priority)</li>
                    <li><strong>Client Event Sign-ups:</strong> 11 requirements (All Mandatory, Mixed Priority)</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Priority Distribution</h3>
                <ul>
                    <li><strong>High Priority:</strong> 25 requirements (81%)</li>
                    <li><strong>Medium Priority:</strong> 4 requirements (13%)</li>
                    <li><strong>Low Priority:</strong> 2 requirements (6%)</li>
                </ul>
            </div>
            <div class="goal-section">
                <h3>Category Distribution</h3>
                <ul>
                    <li><strong>Mandatory:</strong> 22 requirements (71%)</li>
                    <li><strong>Should have:</strong> 9 requirements (29%)</li>
                </ul>
            </div>
        </div>`
    ];

    if (modals['rtm']) {
        modals['rtm'].setContent(rtmContent);
    }

    // Create a general modal that uses C# content for code examples
    if (modals['use-cases']) {
        modals['use-cases'].setContent(csharpContent);
    }

    // Set placeholder content for remaining modals
    ['systems-analysis', 'dream-team-db'].forEach(modalName => {
        if (modals[modalName]) {
            modals[modalName].setContent(placeholderContent);
        }
    });
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking a link
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
});

