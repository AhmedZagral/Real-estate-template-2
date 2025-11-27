/* ============================================
   PRESTIGE PROPERTIES - MAIN JAVASCRIPT
   Pure Vanilla JavaScript (ES6+)
   ============================================ */

(function() {
    'use strict';

    /* ============================================
       UTILITY FUNCTIONS
       ============================================ */
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /* ============================================
       NAVIGATION
       ============================================ */
    
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Sticky Navigation on Scroll
    function handleNavbarScroll() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', debounce(handleNavbarScroll, 10));

    // Mobile Menu Toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ============================================
       HERO SLIDER
       ============================================ */
    
    const heroSlider = document.getElementById('heroSlider');
    
    if (heroSlider) {
        const slides = heroSlider.querySelectorAll('.slide');
        const sliderPrev = document.getElementById('sliderPrev');
        const sliderNext = document.getElementById('sliderNext');
        const sliderDots = document.getElementById('sliderDots');
        let currentSlide = 0;
        let slideInterval;

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });

        const dots = sliderDots.querySelectorAll('.slider-dot');

        function goToSlide(n) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startAutoSlide() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function stopAutoSlide() {
            clearInterval(slideInterval);
        }

        sliderNext.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        sliderPrev.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        startAutoSlide();
    }

    /* ============================================
       SCROLL REVEAL ANIMATIONS
       ============================================ */
    
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', debounce(revealOnScroll, 50));
    revealOnScroll(); // Initial check

    /* ============================================
       FEATURED LISTINGS FILTER
       ============================================ */
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const propertyCards = document.querySelectorAll('.property-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Filter properties
                propertyCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    /* ============================================
       LISTINGS PAGE - ADVANCED FILTER
       ============================================ */
    
    const applyFilterBtn = document.getElementById('applyFilter');
    const resetFilterBtn = document.getElementById('resetFilter');
    const listingsGrid = document.getElementById('listingsGrid');
    const resultsCount = document.getElementById('resultsCount');
    const noResults = document.getElementById('noResults');

    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', filterListings);
    }

    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', resetListingsFilter);
        
        // Also handle reset from no-results button
        const resetFromNoResults = document.getElementById('resetFromNoResults');
        if (resetFromNoResults) {
            resetFromNoResults.addEventListener('click', resetListingsFilter);
        }
    }

    function filterListings() {
        const searchKeyword = document.getElementById('filterSearch').value.toLowerCase();
        const propertyType = document.getElementById('filterType').value;
        const priceRange = document.getElementById('filterPrice').value;
        const bedrooms = document.getElementById('filterBedrooms').value;

        const allCards = listingsGrid.querySelectorAll('.property-card');
        let visibleCount = 0;

        allCards.forEach(card => {
            const cardType = card.getAttribute('data-type');
            const cardPrice = parseInt(card.getAttribute('data-price'));
            const cardBedrooms = parseInt(card.getAttribute('data-bedrooms'));
            const cardKeywords = card.getAttribute('data-keywords').toLowerCase();

            let matchesSearch = !searchKeyword || cardKeywords.includes(searchKeyword);
            let matchesType = propertyType === 'all' || cardType === propertyType;
            let matchesPrice = true;
            let matchesBedrooms = bedrooms === 'all' || cardBedrooms >= parseInt(bedrooms);

            // Price range logic
            if (priceRange !== 'all') {
                const [minPrice, maxPrice] = priceRange.split('-').map(p => parseInt(p));
                matchesPrice = cardPrice >= minPrice && cardPrice <= maxPrice;
            }

            if (matchesSearch && matchesType && matchesPrice && matchesBedrooms) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Update results count
        if (resultsCount) {
            resultsCount.innerHTML = `Showing <strong>${visibleCount}</strong> properties`;
        }

        // Show/hide no results message
        if (noResults) {
            if (visibleCount === 0) {
                listingsGrid.style.display = 'none';
                noResults.style.display = 'block';
            } else {
                listingsGrid.style.display = 'grid';
                noResults.style.display = 'none';
            }
        }
    }

    function resetListingsFilter() {
        document.getElementById('filterSearch').value = '';
        document.getElementById('filterType').value = 'all';
        document.getElementById('filterPrice').value = 'all';
        document.getElementById('filterBedrooms').value = 'all';

        const allCards = listingsGrid.querySelectorAll('.property-card');
        allCards.forEach(card => {
            card.style.display = 'block';
        });

        if (resultsCount) {
            resultsCount.innerHTML = `Showing <strong>${allCards.length}</strong> properties`;
        }

        if (noResults) {
            listingsGrid.style.display = 'grid';
            noResults.style.display = 'none';
        }
    }

    /* ============================================
       BLOG FILTER & SEARCH
       ============================================ */
    
    const blogSearch = document.getElementById('blogSearch');
    const searchBtn = document.getElementById('searchBtn');
    const categoryFilter = document.getElementById('categoryFilter');
    const blogGrid = document.getElementById('blogGrid');
    const blogResultsCount = document.getElementById('blogResultsCount');
    const blogNoResults = document.getElementById('blogNoResults');
    const resetBlogFilterBtn = document.getElementById('resetBlogFilter');

    function filterBlogPosts() {
        if (!blogGrid) return;

        const searchTerm = blogSearch.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const blogCards = blogGrid.querySelectorAll('.blog-card');
        let visibleCount = 0;

        blogCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardKeywords = card.getAttribute('data-keywords').toLowerCase();
            const cardTitle = card.querySelector('.blog-title').textContent.toLowerCase();
            const cardExcerpt = card.querySelector('.blog-excerpt').textContent.toLowerCase();

            const matchesSearch = !searchTerm || 
                cardKeywords.includes(searchTerm) || 
                cardTitle.includes(searchTerm) || 
                cardExcerpt.includes(searchTerm);
            
            const matchesCategory = selectedCategory === 'all' || cardCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Update results count
        if (blogResultsCount) {
            blogResultsCount.innerHTML = `Showing <strong>${visibleCount}</strong> articles`;
        }

        // Show/hide no results
        if (blogNoResults) {
            if (visibleCount === 0) {
                blogGrid.style.display = 'none';
                blogNoResults.style.display = 'block';
            } else {
                blogGrid.style.display = 'grid';
                blogNoResults.style.display = 'none';
            }
        }
    }

    function resetBlogFilters() {
        if (blogSearch) blogSearch.value = '';
        if (categoryFilter) categoryFilter.value = 'all';
        
        if (blogGrid) {
            const blogCards = blogGrid.querySelectorAll('.blog-card');
            blogCards.forEach(card => {
                card.style.display = 'block';
            });

            if (blogResultsCount) {
                blogResultsCount.innerHTML = `Showing <strong>${blogCards.length}</strong> articles`;
            }

            if (blogNoResults) {
                blogGrid.style.display = 'grid';
                blogNoResults.style.display = 'none';
            }
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', filterBlogPosts);
    }

    if (blogSearch) {
        blogSearch.addEventListener('keyup', debounce(filterBlogPosts, 300));
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterBlogPosts);
    }

    if (resetBlogFilterBtn) {
        resetBlogFilterBtn.addEventListener('click', resetBlogFilters);
    }

    /* ============================================
       CONTACT FORM HANDLING
       ============================================ */
    
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form validation
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const inquiryType = document.getElementById('inquiryType').value;
            const message = document.getElementById('message').value;
            const privacy = document.getElementById('privacy').checked;

            if (!firstName || !lastName || !email || !inquiryType || !message || !privacy) {
                alert('Please fill in all required fields and accept the privacy policy.');
                return;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Display success message (since this is a static form)
            alert('Thank you for your inquiry! Our team will contact you within 24 hours.\n\nNote: This is a static demo. To enable email functionality, please configure a server-side script or email service as detailed in the documentation.');
            
            // Reset form
            contactForm.reset();
        });
    }

    /* ============================================
       SCROLL TO TOP BUTTON
       ============================================ */
    
    const scrollTopBtn = document.getElementById('scrollTop');

    function handleScrollTopButton() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }

    if (scrollTopBtn) {
        window.addEventListener('scroll', debounce(handleScrollTopButton, 100));
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ============================================
       ANIMATED COUNTER FOR STATS
       ============================================ */
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Trigger counters when in viewport
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    if (statNumbers.length > 0) {
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, observerOptions);

        statNumbers.forEach(stat => statObserver.observe(stat));
    }

    /* ============================================
       VIEW TOGGLE (Grid/List) - Optional Enhancement
       ============================================ */
    
    const viewButtons = document.querySelectorAll('.view-btn');
    
    if (viewButtons.length > 0) {
        viewButtons.forEach(button => {
            button.addEventListener('click', () => {
                const view = button.getAttribute('data-view');
                
                viewButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const grid = button.closest('.container').querySelector('.listings-grid, .blog-grid');
                
                if (grid) {
                    if (view === 'list') {
                        grid.style.gridTemplateColumns = '1fr';
                    } else {
                        grid.style.gridTemplateColumns = '';
                    }
                }
            });
        });
    }

    /* ============================================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ============================================ */
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* ============================================
       INITIALIZE ON PAGE LOAD
       ============================================ */
    
    window.addEventListener('load', () => {
        handleNavbarScroll();
        handleScrollTopButton();
        revealOnScroll();
    });

})();
