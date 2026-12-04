document.addEventListener('DOMContentLoaded', function () {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !navMenu.classList.contains('show'));
                icon.classList.toggle('fa-times', navMenu.classList.contains('show'));
            }
        });
    }

    // 2. Ensure floating Back-to-Top button exists on all pages (including detail pages)
    let backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) {
        backToTopBtn = document.createElement('a');
        backToTopBtn.id = 'backToTop';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.href = '#';
        backToTopBtn.setAttribute('aria-label', 'Kembali ke atas');
        backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(backToTopBtn);
    }

    function toggleBackToTopButton() {
        if (!backToTopBtn) return;
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    backToTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 3. Upgrade header logo on detail pages so it matches index.html Madura emblem
    if (document.querySelector('.detail-page')) {
        const logoIcon = document.querySelector('header .logo-icon');
        if (logoIcon && !logoIcon.querySelector('svg')) {
            logoIcon.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 10c1.5-4.5 5-6 8-6s6.5 1.5 8 6c-2.5-1.2-5-1.5-8-1.5S6.5 8.8 4 10z"/>
                    <path d="M6.5 13.5L12 10l5.5 3.5L12 20l-5.5-6.5z"/>
                    <circle cx="12" cy="13.5" r="1.4" fill="currentColor" stroke="none"/>
                </svg>
            `;
        }
        const logoText = document.querySelector('header .logo-text');
        if (logoText && !logoText.querySelector('.logo-sub')) {
            const sub = document.createElement('span');
            sub.className = 'logo-sub';
            sub.textContent = 'Bhumi Trunojoyo • Madura';
            logoText.appendChild(sub);
        }
        const logoBox = document.querySelector('header .logo');
        if (logoBox && logoBox.tagName !== 'A') {
            logoBox.style.cursor = 'pointer';
            logoBox.addEventListener('click', () => {
                window.location.href = '../index.html';
            });
        }
    }

    // 4. Header scroll effect & hero parallax
    const header = document.getElementById('header');
    const heroSlides = document.querySelectorAll('.hero-slider .slide');

    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }

        toggleBackToTopButton();

        if (heroSlides.length > 0 && window.scrollY < window.innerHeight) {
            const offset = window.scrollY * 0.35;
            heroSlides.forEach(slide => {
                slide.style.transform = `translateY(${offset}px)`;
            });
        }
    });

    // 5. Hero Slider
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;

    function showSlide(index) {
        if (slides.length === 0) return;
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        slides[index].classList.add('active');
        if (indicators[index]) {
            indicators[index].classList.add('active');
        }
        currentSlide = index;
    }

    function nextSlide() {
        if (slides.length === 0) return;
        showSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        if (slides.length === 0) return;
        showSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    if (slides.length > 0) {
        let slideInterval = setInterval(nextSlide, 5500);

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5500);
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        }

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showSlide(index);
                resetInterval();
            });
        });
    }

    // 6. Filter & Search functionality for Wisata section
    const wisataSection = document.getElementById('wisata');
    if (wisataSection) {
        const filterButtons = wisataSection.querySelectorAll('.filter-btn');
        const gridItems = wisataSection.querySelectorAll('.grid-item');
        const searchInput = document.getElementById('wisataSearch');
        const emptyState = document.getElementById('wisataEmpty');
        let activeFilter = 'all';

        function applyWisataFilters() {
            const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
            let visibleCount = 0;

            gridItems.forEach(item => {
                const category = item.getAttribute('data-category') || '';
                const textContent = item.textContent.toLowerCase();
                const matchesCategory = activeFilter === 'all' || category === activeFilter;
                const matchesSearch = query === '' || textContent.includes(query);

                if (matchesCategory && matchesSearch) {
                    item.style.display = 'flex';
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            if (emptyState) {
                emptyState.classList.toggle('show', visibleCount === 0);
            }
        }

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                activeFilter = button.getAttribute('data-filter') || 'all';
                applyWisataFilters();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', applyWisataFilters);
        }
    }

    // 7. Interactive Madurese Proverb Switcher
    const nextProverbBtn = document.getElementById('nextProverbBtn');
    const proverbQuote = document.getElementById('proverbQuote');
    const proverbMeaning = document.getElementById('proverbMeaning');

    if (nextProverbBtn && proverbQuote && proverbMeaning) {
        const proverbs = [
            {
                quote: '“Bhuppa’ Bhâbhu’ Ghuru Rato”',
                meaning: 'Hierarki penghormatan utama masyarakat Madura: Ayah, Ibu, Guru (Ulama), dan Pemimpin pemerintahan.'
            },
            {
                quote: '“Abhântal Ombâ’, Asapo’ Angèn”',
                meaning: 'Berbantal ombak, berselimut angin — falsafah ketangguhan dan keberanian pelaut Madura mengarungi samudra.'
            },
            {
                quote: '“Rampa’ Naong Baringin Korong”',
                meaning: 'Hidup rukun, teduh, dan saling mengayomi di bawah kebersamaan serta persatuan masyarakat.'
            },
            {
                quote: '“Settong Dhere”',
                meaning: 'Satu darah dan satu ikatan persaudaraan yang mempererat tali silaturahmi masyarakat Madura di mana saja.'
            },
            {
                quote: '“Ango’an Potèa Tolang Ètèmbhâng Potè Mata”',
                meaning: 'Lebih baik berputih tulang daripada berputih mata — tekad kuat menjaga martabat dan kehormatan diri.'
            }
        ];
        let proverbIndex = 0;

        nextProverbBtn.addEventListener('click', () => {
            proverbIndex = (proverbIndex + 1) % proverbs.length;
            proverbQuote.textContent = proverbs[proverbIndex].quote;
            proverbMeaning.textContent = proverbs[proverbIndex].meaning;
        });
    }

    // 8. Smooth scrolling for anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                if (navMenu && navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                    const icon = mobileMenuToggle && mobileMenuToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }

                window.scrollTo({
                    top: targetElement.offsetTop - 78,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 9. Active navigation link on scroll (index.html)
    if (document.getElementById('home')) {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');

        window.addEventListener('scroll', () => {
            let currentSection = 'home';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 130;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
            });
        });
    }

    // 10. Scroll reveal animations
    const animatedElements = document.querySelectorAll('.grid-item, .about-content, .culture-card');
    if ('IntersectionObserver' in window && animatedElements.length > 0) {
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(22px)';
        });

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        animatedElements.forEach(el => observer.observe(el));
    }

    // 11. Interactive Lightbox for Detail Gallery Images
    const galleryImages = document.querySelectorAll('.gallery-item img');
    if (galleryImages.length > 0) {
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Tutup galeri"><i class="fas fa-times"></i></button>
            <img src="" alt="Preview galeri">
        `;
        document.body.appendChild(modal);

        const modalImg = modal.querySelector('img');
        const closeBtn = modal.querySelector('.lightbox-close');

        const closeModal = () => modal.classList.remove('open');

        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                modalImg.src = img.src;
                modalImg.alt = img.alt || 'Galeri Wisata Sampang';
                modal.classList.add('open');
            });
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) {
                closeModal();
            }
        });
    }

    toggleBackToTopButton();
});
