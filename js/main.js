document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Handling
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.addEventListener('transitionend', () => {
                preloader.style.display = 'none';
                document.body.style.overflow = 'auto'; // Re-enable scrolling
            });
        }, 800); // Minimum 800ms display for preloader
        document.body.style.overflow = 'hidden'; // Disable scrolling during preloader
    }

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.main-nav .nav-links');
    const authButtons = document.querySelector('.main-nav .auth-buttons');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            authButtons.classList.toggle('active'); // Toggle auth buttons for mobile
            menuToggle.querySelector('i').classList.toggle('fa-bars');
            menuToggle.querySelector('i').classList.toggle('fa-times'); // Change icon to 'X'
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                authButtons.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // 3. Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show button after scrolling 300px down
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scroll to top
            });
        });
    }

    // 4. Highlight Active Navigation Link
    // Get the current page's file name (e.g., "index.html", "services.html")
    const currentPath = window.location.pathname.split('/').pop();
    const navLinksList = document.querySelectorAll('.main-nav .nav-links a');
    navLinksList.forEach(link => {
        // Check if the link's href matches the current file name
        // Also handle the case where root path is accessed (e.g., "http://localhost/" instead of "http://localhost/index.html")
        if (link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });


    // --- HOME PAGE SPECIFIC JAVASCRIPT ---
    // This block runs ONLY if the body has the 'home-page' class
    if (document.body.classList.contains('home-page')) {
        // 5. Hero Section Slider
        const slides = document.querySelectorAll('.hero-slide');
        const prevBtn = document.querySelector('.prev-slide');
        const nextBtn = document.querySelector('.next-slide');
        const sliderDotsContainer = document.querySelector('.slider-dots');
        let currentSlide = 0;
        let slideInterval;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                // Reset animations for content within the slide
                slide.querySelectorAll('.fade-in-up').forEach(el => {
                    el.classList.remove('animate');
                });
            });
            slides[index].classList.add('active');
            // Trigger animations for content in the active slide
            slides[index].querySelectorAll('.fade-in-up').forEach(el => {
                el.classList.add('animate');
            });
            updateDots(index);
            resetAutoSlide();
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        function createDots() {
            if (sliderDotsContainer) { // Ensure container exists
                slides.forEach((_, i) => {
                    const dot = document.createElement('span');
                    dot.classList.add('dot');
                    dot.addEventListener('click', () => showSlide(i));
                    sliderDotsContainer.appendChild(dot);
                });
            }
        }

        function updateDots(index) {
            document.querySelectorAll('.slider-dots .dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        function startAutoSlide() {
            slideInterval = setInterval(nextSlide, 7000); // Change slide every 7 seconds
        }

        function resetAutoSlide() {
            clearInterval(slideInterval);
            startAutoSlide();
        }

        if (slides.length > 0 && prevBtn && nextBtn && sliderDotsContainer) { // Check all elements exist
            createDots();
            showSlide(currentSlide); // Show initial slide
            startAutoSlide(); // Start auto-sliding

            prevBtn.addEventListener('click', prevSlide);
            nextBtn.addEventListener('click', nextSlide);
        }

        // 6. Services Highlight Carousel (on home page)
        const servicesCarousel = document.querySelector('.services-carousel');
        const carouselPrev = document.querySelector('.carousel-prev');
        const carouselNext = document.querySelector('.carousel-next');
        let scrollAmount = 0;
        const scrollStep = 330; // Card width + margin (300px + 15px + 15px)

        if (servicesCarousel && carouselPrev && carouselNext) { // Check all elements exist
            carouselNext.addEventListener('click', () => {
                scrollAmount += scrollStep;
                // Prevent scrolling too far
                const maxScroll = servicesCarousel.scrollWidth - servicesCarousel.clientWidth;
                if (scrollAmount > maxScroll) {
                    scrollAmount = maxScroll;
                }
                servicesCarousel.style.transform = `translateX(-${scrollAmount}px)`;
            });

            carouselPrev.addEventListener('click', () => {
                scrollAmount -= scrollStep;
                // Prevent scrolling before the start
                if (scrollAmount < 0) {
                    scrollAmount = 0;
                }
                servicesCarousel.style.transform = `translateX(-${scrollAmount}px)`;
            });
        }
    } // End of home-page specific JS check


    // --- PORTFOLIO PAGE SPECIFIC JAVASCRIPT ---
    // This block runs ONLY if the body has the 'portfolio-page' class
    if (document.body.classList.contains('portfolio-page')) {
        const filterTabs = document.querySelectorAll('.filter-tab');
        const portfolioItems = document.querySelectorAll('.portfolio-item');

        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs
                filterTabs.forEach(t => t.classList.remove('active'));
                // Add active class to the clicked tab
                tab.classList.add('active');

                const filterValue = tab.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                        // Optional: Re-trigger reveal animation for visible items after filter change
                        // Remove 'visible' class, force reflow, then add 'visible' again
                        item.classList.remove('visible');
                        void item.offsetWidth; // Trigger reflow to restart CSS transition
                        item.classList.add('visible');
                    } else {
                        item.classList.add('hidden');
                        item.classList.remove('visible'); // Hide items cleanly
                    }
                });
            });
        });
    } // End of portfolio-page specific JS check


    // --- GLOBAL JAVASCRIPT (FOR ALL PAGES) ---

    // 7. Counter Animation Function (defined globally now)
    const speed = 200; // The lower the number, the faster the count
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const increment = target / speed;

        const updateCount = () => {
            if (count < target) {
                count += increment;
                counter.textContent = Math.ceil(count);
                requestAnimationFrame(updateCount);
            } else {
                counter.textContent = target;
            }
        };
        updateCount();
    };


    // Intersection Observer for general reveal elements and counters
    const revealElements = document.querySelectorAll('.reveal-element');
    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible'); // Add a class to trigger CSS animation
                
                // If it's the 'why-choose-us' section (or a parent containing counters), start counters
                if (entry.target.classList.contains('why-choose-us') || entry.target.querySelector('.counter')) {
                    entry.target.querySelectorAll('.counter').forEach(counter => {
                        // Check if counter has already been animated to prevent re-animation on scroll
                        if (!counter.classList.contains('animated')) {
                            animateCounter(counter);
                            counter.classList.add('animated'); // Mark as animated
                        }
                    });
                }
                
                // Stop observing once animated (removes the element from the observer's watch list)
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // Also observe the specific counter elements' parents for better triggering, if they are not already part of a reveal-element
    // This is useful if a counter is deeply nested and its direct parent is not a reveal-element
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        // If the counter's direct parent (or closest ancestor) is not already a reveal-element, observe it
        if (!counter.closest('.reveal-element')) {
            observer.observe(counter); // Observe the counter itself or its closest relevant parent
        }
    });

}); // End of DOMContentLoaded

        // JavaScript لفتح/إغلاق FAQ Accordion
        document.addEventListener('DOMContentLoaded', () => {
            const accordionHeaders = document.querySelectorAll('.accordion-header');
            accordionHeaders.forEach(header => {
                header.addEventListener('click', () => {
                    const content = header.nextElementSibling;
                    const icon = header.querySelector('i');

                    header.classList.toggle('active');
                    content.classList.toggle('active');
                    if (content.classList.contains('active')) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
                    } else {
                        content.style.maxHeight = '0';
                        icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                    }
                });
            });

            // JavaScript لمعالجة إرسال النموذج (الآن سيرسل إلى ملف PHP)
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function(event) {
                    event.preventDefault(); // منع الإرسال الافتراضي للصفحة

                    const formData = new FormData(this);

                    fetch('process_contact.php', {
                        method: 'POST',
                        body: formData
                    })
                    .then(response => response.json()) // نتوقع استجابة JSON من الخادم
                    .then(data => {
                        if (data.success) {
                            Swal.fire({
                                title: 'تم الإرسال بنجاح!',
                                text: 'شكرًا لك، لقد تم استلام رسالتك وسنتواصل معك قريبًا.',
                                icon: 'success',
                                confirmButtonText: 'حسناً'
                            }).then(() => {
                                contactForm.reset(); // مسح النموذج بعد الإرسال الناجح
                            });
                        } else {
                            Swal.fire({
                                title: 'خطأ!',
                                text: data.message || 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مرة أخرى.',
                                icon: 'error',
                                confirmButtonText: 'حسناً'
                            });
                        }
                    })
                    .catch(error => {
                        console.error('Fetch error:', error);
                        Swal.fire({
                            title: 'خطأ في الاتصال!',
                            text: 'حدث خطأ في الشبكة أو الخادم. يرجى المحاولة مرة أخرى لاحقاً.',
                            icon: 'error',
                            confirmButtonText: 'حسناً'
                        });
                    });
                });
            }
        });

       document.addEventListener('DOMContentLoaded', () => {
            const loginForm = document.getElementById('loginForm');
            if (loginForm) {
                loginForm.addEventListener('submit', function(event) {
                    event.preventDefault(); // منع الإرسال الافتراضي للصفحة

                    const username_email = document.getElementById('username_email').value;
                    const password = document.getElementById('password').value;

                    // هنا يجب إرسال البيانات إلى Backend للتحقق من صحة تسجيل الدخول
                    // مثال باستخدام fetch (يتطلب backend حقيقي للتحقق من البيانات)
                    fetch('process_login.php', { // سيتم إنشاء هذا الملف في خطوة لاحقة
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ username_email, password })
                    })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            Swal.fire({
                                title: 'تم تسجيل الدخول بنجاح!',
                                text: 'أهلاً بك مرة أخرى في حسابك.',
                                icon: 'success',
                                confirmButtonText: 'حسناً'
                            }).then(() => {
                                // هنا يمكنك إعادة توجيه المستخدم إلى لوحة التحكم أو الصفحة الرئيسية
                                window.location.href = 'index.html'; // أو dashboard.html
                            });
                        } else {
                            Swal.fire({
                                title: 'خطأ في تسجيل الدخول!',
                                text: data.message || 'البريد الإلكتروني/اسم المستخدم أو كلمة المرور غير صحيحة.',
                                icon: 'error',
                                confirmButtonText: 'أعد المحاولة'
                            });
                        }
                    })
                    .catch(error => {
                        console.error('Fetch error:', error);
                        Swal.fire({
                            title: 'خطأ في الاتصال!',
                            text: 'حدث خطأ في الشبكة أو الخادم. يرجى المحاولة مرة أخرى لاحقاً.',
                            icon: 'error',
                            confirmButtonText: 'حسناً'
                        });
                    });
                });
            }
        });    
        
        document.addEventListener('DOMContentLoaded', () => {
            const registerForm = document.getElementById('registerForm');
            if (registerForm) {
                registerForm.addEventListener('submit', function(event) {
                    event.preventDefault(); // منع الإرسال الافتراضي للصفحة

                    const fullName = document.getElementById('full_name').value;
                    const email = document.getElementById('email').value;
                    const phone = document.getElementById('phone').value;
                    const password = document.getElementById('password').value;
                    const confirmPassword = document.getElementById('confirm_password').value;

                    if (password !== confirmPassword) {
                        Swal.fire({
                            title: 'كلمة المرور غير متطابقة!',
                            text: 'الرجاء التأكد من أن كلمتي المرور متطابقتين.',
                            icon: 'error',
                            confirmButtonText: 'حسناً'
                        });
                        return; // إيقاف تنفيذ الكود إذا لم تتطابق كلمات المرور
                    }

                    // هنا يجب إرسال البيانات إلى Backend لإنشاء الحساب
                    // مثال باستخدام fetch (يتطلب backend حقيقي لمعالجة البيانات)
                    fetch('process_register.php', { // سيتم إنشاء هذا الملف في خطوة لاحقة
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ fullName, email, phone, password })
                    })
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            Swal.fire({
                                title: 'تم إنشاء الحساب بنجاح!',
                                text: 'يمكنك الآن تسجيل الدخول باستخدام بياناتك الجديدة.',
                                icon: 'success',
                                confirmButtonText: 'تسجيل الدخول'
                            }).then(() => {
                                // هنا يمكنك إعادة توجيه المستخدم إلى صفحة تسجيل الدخول
                                window.location.href = 'login.html';
                            });
                        } else {
                            Swal.fire({
                                title: 'خطأ في إنشاء الحساب!',
                                text: data.message || 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
                                icon: 'error',
                                confirmButtonText: 'أعد المحاولة'
                            });
                        }
                    })
                    .catch(error => {
                        console.error('Fetch error:', error);
                        Swal.fire({
                            title: 'خطأ في الاتصال!',
                            text: 'حدث خطأ في الشبكة أو الخادم. يرجى المحاولة مرة أخرى لاحقاً.',
                            icon: 'error',
                            confirmButtonText: 'حسناً'
                        });
                    });
                });
            }
        });        