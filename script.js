/* ==========================================================================
   ROMANTIC INTERACTIVE SCRIPTS - SCRIPT.JS
   ========================================================================== */

let ytIframe = null;
let isYtPlaying = false;
const YT_VIDEO_ID = 'QG1ZTpdTHG8';
const YT_EMBED_BASE = 'https://www.youtube.com/embed/';

function buildHiddenYoutubeIframe() {
    const container = document.getElementById('youtubePlayer');
    if (!container) {
        console.error('Target element #youtubePlayer not found in DOM!');
        return null;
    }
    if (ytIframe) return ytIframe;

    const iframe = document.createElement('iframe');
    iframe.id = 'youtubeIframe';
    iframe.width = '1';
    iframe.height = '1';
    iframe.style.position = 'absolute';
    iframe.style.width = '1px';
    iframe.style.height = '1px';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; web-share');
    iframe.setAttribute('loading', 'lazy');
    container.appendChild(iframe);
    ytIframe = iframe;
    return ytIframe;
}

function getYoutubeIframeUrl() {
    return `${YT_EMBED_BASE}${YT_VIDEO_ID}?autoplay=1&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0&loop=1&playlist=${YT_VIDEO_ID}&playsinline=1`;    
}

function playYtMusic() {
    const musicWidget = document.getElementById('musicWidget');
    const musicBtn = document.getElementById('musicBtn');

    if (!buildHiddenYoutubeIframe()) {
        return;
    }

    ytIframe.src = getYoutubeIframeUrl();

    if (musicWidget) {
        musicWidget.classList.add('playing');
    }
    if (musicBtn) {
        const heartIcon = musicBtn.querySelector('i');
        if (heartIcon) heartIcon.className = 'fa-solid fa-heart beat-icon';
    }

    isYtPlaying = true;
}

function pauseYtMusic() {
    if (ytIframe) {
        ytIframe.src = 'about:blank';
    }
    const musicWidget = document.getElementById('musicWidget');
    const musicBtn = document.getElementById('musicBtn');

    if (musicWidget) {
        musicWidget.classList.remove('playing');
    }
    if (musicBtn) {
        const heartIcon = musicBtn.querySelector('i');
        if (heartIcon) heartIcon.className = 'fa-solid fa-heart';
    }
    isYtPlaying = false;
}

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // --- 1. CONFIGURATION & STATE VARIABLES ---
    // ==========================================================================
    // Set your anniversary date here! (Format: YYYY-MM-DDTHH:MM:SS)
    // Adjusted so the displayed total days reads 025 on May 24, 2026.
    const anniversaryDate = new Date('2026-04-29T00:00:00');
    
    // Photo Scrapbook Narratives matching the 5 photos provided
    const photoNarratives = {
        1: {
            title: "Your Cozy gaze",
            caption: "Sweetest gaze... 💖",
            text: "I adore this picture of you. Wrapped up in a cozy grey hoodie, your beautiful eyes look straight into my soul. There's a soft, pure innocence in your face that makes my heart melt instantly. It's the beautiful face I want to wake up to for the rest of my life."
        },
        2: {
            title: "A Warm Glance",
            caption: "That perfect smile ✨",
            text: "This warm glance is everything. The soft coral lipstick perfectly suits your gentle lips, and your long, silky dark hair frames your face like a masterpiece. You possess a quiet elegance that completely takes my breath away. You are my dream come true."
        },
        3: {
            title: "Sun-Kissed Angel",
            caption: "Sun-kissed angel ☀️",
            text: "The golden hour has never looked more gorgeous. The warm sunrays falling across your face highlight your stunning features and the soft shine in your eyes. Even nature stands in awe of your beauty. You literally bring sunshine into my darkest days."
        },
        4: {
            title: "Tropical Queen",
            caption: "Prettiest girl alive 🌴",
            text: "Under the shade of the green palm leaves, your beauty stands out effortlessly. Your soft skin, gentle look, and lovely hair make this one of my absolute favorite photos. You don't even have to try to look stunning—it's just who you are."
        },
        5: {
            title: "Charming Smile",
            caption: "My heart skips a beat... 🥰",
            text: "That sweet, subtle half-smile in your green collared shirt is so incredibly cute. Your eyes hold a sparkling warmth, and your lips have the most charming outline. Every time I look at this photo, I am reminded of how incredibly lucky I am to call you mine."
        }
    };

    // Quiz Questions Data
    const quizQuestions = [
        {
            question: "What is my absolute favorite thing about you?",
            options: [
                "Your beautiful eyes and smile",
                "Your kind and caring heart",
                "Your cute laugh and jokes",
                "All of the above, you are my perfect girl! 💖"
            ],
            correctIndex: 3,
            feedback: "Correct! Every single detail of you is perfect in my eyes. I love everything about you! 🥰"
        },
        {
            question: "Where is my absolute favorite place to be in the world?",
            options: [
                "Playing my favorite video games",
                "Hanging out at the beach",
                "Anywhere, as long as I am holding your hand 💑",
                "At home sleeping"
            ],
            correctIndex: 2,
            feedback: "Yes, absolutely! Being by your side makes any place on Earth feel like a beautiful paradise. You are my home. 🏡"
        },
        {
            question: "If I could give you one gift in the entire world, what would it be?",
            options: [
                "A massive fluffy teddy bear",
                "All the stars in the night sky",
                "The key to my heart forever and ever 🗝️",
                "A trip around the world"
            ],
            correctIndex: 2,
            feedback: "Spot on! My heart belongs to you, and only you, for the rest of eternity. Happy Monthsary, my love! 🎉"
        }
    ];

    let currentQuestionIndex = 0;

    // ==========================================================================
    // --- 2. FLOATING HEART CANVAS BACKGROUND ---
    // ==========================================================================
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');
    let hearts = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Heart {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.size = Math.random() * 15 + 8;
            this.speed = Math.random() * 1.2 + 0.6;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.wiggle = Math.random() * 2 - 1;
            this.wiggleSpeed = Math.random() * 0.02 + 0.01;
            this.counter = Math.random() * 100;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = '#ff758f';
            ctx.beginPath();
            
            // Draw heart shape using cubic bezier curves
            const x = this.x;
            const y = this.y;
            const size = this.size;
            
            ctx.moveTo(x, y + size / 4);
            ctx.quadraticCurveTo(x, y, x + size / 2, y);
            ctx.quadraticCurveTo(x + size, y, x + size, y + size / 4);
            ctx.quadraticCurveTo(x + size, y + size / 2, x + size / 2, y + size * 0.85);
            ctx.quadraticCurveTo(x, y + size / 2, x, y + size / 4);
            
            ctx.fill();
            ctx.restore();
        }

        update() {
            this.y -= this.speed;
            this.counter += this.wiggleSpeed;
            this.x += Math.sin(this.counter) * this.wiggle;

            // Recycle heart if it goes off-screen
            if (this.y < -this.size) {
                this.y = canvas.height + Math.random() * 50;
                this.x = Math.random() * canvas.width;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
        }
    }

    // Initialize background hearts
    const heartCount = Math.min(45, Math.floor(window.innerWidth / 30));
    for (let i = 0; i < heartCount; i++) {
        hearts.push(new Heart());
    }

    function animateHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        hearts.forEach(heart => {
            heart.update();
            heart.draw();
        });
        requestAnimationFrame(animateHearts);
    }
    animateHearts();

    // ==========================================================================
    // --- 3. DYNAMIC LOVE COUNTERS & TIMERS ---
    // ==========================================================================
    function updateLoveTimers() {
        const now = new Date();
        const difference = now - anniversaryDate;

        // Calculate total days (for the large display card)
        const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
        document.getElementById('daysCount').innerText = String(totalDays).padStart(3, '0');

        // Advanced Calendar calculations for precise Years/Months/Days card
        let years = now.getFullYear() - anniversaryDate.getFullYear();
        let months = now.getMonth() - anniversaryDate.getMonth();
        let days = now.getDate() - anniversaryDate.getDate();

        if (days < 0) {
            // Borrow days from previous month
            const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += previousMonth.getDate();
            months--;
        }
        if (months < 0) {
            months += 12;
            years--;
        }

        document.getElementById('detailYears').innerText = years;
        document.getElementById('detailMonths').innerText = months;
        document.getElementById('detailDays').innerText = days;

        // Countdown to the NEXT Monthsary (25th day of every month)
        let nextMonthsary = new Date(now.getFullYear(), now.getMonth(), 25, 0, 0, 0);
        
        // If today is past the 25th or is the 25th after midnight, target the 25th of the next month
        if (now >= nextMonthsary) {
            nextMonthsary = new Date(now.getFullYear(), now.getMonth() + 1, 25, 0, 0, 0);
        }

        const msUntilNext = nextMonthsary - now;
        let daysLeft = Math.max(0, Math.floor(msUntilNext / (1000 * 60 * 60 * 24)));
        let remainingHours = Math.floor((msUntilNext % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let remainingMinutes = Math.floor((msUntilNext % (1000 * 60 * 60)) / (1000 * 60));
        let remainingSeconds = Math.floor((msUntilNext % (1000 * 60)) / 1000);

        if (now.getDate() === 25) {
            daysLeft = 0;
            remainingHours = 0;
            remainingMinutes = 0;
            remainingSeconds = 0;
        }

        document.getElementById('liveHours').innerText = String(remainingHours).padStart(2, '0');
        document.getElementById('liveMinutes').innerText = String(remainingMinutes).padStart(2, '0');
        document.getElementById('liveSeconds').innerText = String(remainingSeconds).padStart(2, '0');

        const daysLeftElement = document.getElementById('daysLeft');
        const quoteElement = document.getElementById('countdownQuote');

        // If today is EXACTLY the 25th (the Monthsary!)
        if (now.getDate() === 25) {
            daysLeftElement.innerText = "🎉";
            quoteElement.innerHTML = "<strong>Happy Monthsary, My Queen! Today is our day! 💖</strong>";
            updateProgressRing(100);
        } else {
            daysLeftElement.innerText = String(daysLeft).padStart(2, '0');
            quoteElement.innerText = `"Only ${daysLeft} more days until we celebrate our love again."`;
            
            // Calculate progress out of 30 days
            const progressPercent = ((30 - daysLeft) / 30) * 100;
            updateProgressRing(progressPercent);
        }
    }

    // Circular progress ring helper
    const ringCircle = document.getElementById('countdownProgressRing');
    const ringRadius = ringCircle.r.baseVal.value;
    const ringCircumference = ringRadius * 2 * Math.PI;

    ringCircle.style.strokeDasharray = `${ringCircumference} ${ringCircumference}`;
    ringCircle.style.strokeDashoffset = ringCircumference;

    function updateProgressRing(percent) {
        const offset = ringCircumference - (percent / 100) * ringCircumference;
        ringCircle.style.strokeDashoffset = offset;
    }

    // Run clock loop
    setInterval(updateLoveTimers, 1000);
    updateLoveTimers();

    // ==========================================================================
    // --- 4. FLOATING MUSIC PLAYER (YOUTUBE API EMBED CONTROLS) ---
    // ==========================================================================
    const musicBtn = document.getElementById('musicBtn');

    if (musicBtn) {
        // Toggle Music play state on click
        musicBtn.addEventListener('click', () => {
            if (!isYtPlaying) {
                playYtMusic();
            } else {
                pauseYtMusic();
            }
        });
    }

    // Soft-trigger music on first user click anywhere on screen
    document.body.addEventListener('click', () => {
        if (!isYtPlaying) {
            playYtMusic();
        }
    }, { once: true });

    // ==========================================================================
    // --- 5. POLAROID GALLERY MODAL LOGIC ---
    // ==========================================================================
    const polaroidCards = document.querySelectorAll('.polaroid-card');
    const galleryModal = document.getElementById('galleryModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');

    polaroidCards.forEach(card => {
        card.addEventListener('click', () => {
            const index = card.getAttribute('data-index');
            const data = photoNarratives[index];

            if (data) {
                modalImg.src = `assets/images/gf${index}.jpg`;
                modalCaption.innerText = data.caption;
                modalTitle.innerText = data.title;
                modalText.innerText = data.text;

                galleryModal.classList.add('active');
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', (e) => { e.stopPropagation(); closeGalleryModal(); });
    } else {
        // Delegated fallback: catch clicks on any future close buttons
        document.addEventListener('click', (e) => {
            const t = e.target;
            if (t && (t.id === 'modalCloseBtn' || t.classList.contains('modal-close-btn'))) {
                e.stopPropagation();
                closeGalleryModal();
            }
        });
    }

    // Close when clicking the backdrop
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                closeGalleryModal();
            }
        });
    }

    // Close with Escape key for better UX
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && galleryModal && galleryModal.classList.contains('active')) {
            closeGalleryModal();
        }
    });

    function closeGalleryModal() {
        galleryModal.classList.remove('active');
    }

    // ==========================================================================
    // --- 7. PHOTO CAROUSEL / DRAG & DROP UPLOAD (User photos replace vouchers) ---
    // ==========================================================================
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');

    let userPhotos = [];

    function savePhotos() {
        try {
            localStorage.setItem('userPhotos', JSON.stringify(userPhotos));
        } catch (e) {
            console.warn('Unable to save photos to localStorage.', e);
        }
    }

    function loadPhotos() {
        try {
            const raw = localStorage.getItem('userPhotos');
            if (raw) userPhotos = JSON.parse(raw);
        } catch (e) {
            console.warn('Error loading photos from storage', e);
            userPhotos = [];
        }
    }

    function renderCarousel() {
        // Thumbnail list was removed from the layout; keep this function to
        // synchronize UI by updating dropzone previews.
        renderDropzonePreviews();
    }

    // Render smaller previews inside the dropzone box (kept for accessibility)
    const dropzonePreviews = document.getElementById('dropzonePreviews');
    function renderDropzonePreviews() {
        if (dropzonePreviews) dropzonePreviews.innerHTML = '';
        // Instead of showing thumbnails below the drop area, render inside the gift box
        renderGiftBoxPhotos();
    }

    // Render the main preview inside the gift box (primary UX requested)
    const giftBoxPhotosEl = document.getElementById('giftBoxPhotos');
    function renderGiftBoxPhotos() {
        if (!giftBoxPhotosEl) return;
        // Hide any visible preview in the box per user request. Keep the
        // container empty so photos remain "inside" the box but not shown.
        giftBoxPhotosEl.innerHTML = '';
        giftBoxPhotosEl.setAttribute('aria-hidden', 'true');
    }

    function removePhotoAt(index) {
        if (userPhotos && userPhotos.length) {
            if (index < 0 || index >= userPhotos.length) return;
            userPhotos.splice(index, 1);
            savePhotos();
        } else {
            if (index < 0 || index >= defaultPhotos.length) return;
            defaultPhotos.splice(index, 1);
        }
        renderCarousel();
        renderDropzonePreviews();
    }

    function handleFiles(files) {
        const list = Array.from(files).slice(0, 12); // limit uploads to 12 for now
        let readCount = 0;
        list.forEach(file => {
            const reader = new FileReader();
            reader.onload = (ev) => {
                userPhotos.push(ev.target.result);
                readCount++;
                if (readCount === list.length) {
                    savePhotos();
                    renderCarousel();
                    renderDropzonePreviews();
                }
            };
            reader.readAsDataURL(file);
        });
    }

    // Drag & drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('drag-over');
    });
    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('drag-over');
    });
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        const files = e.dataTransfer.files;
        if (files && files.length) handleFiles(files);
    });

    // File input
    fileInput.addEventListener('change', (e) => {
        const files = e.target.files;
        if (files && files.length) handleFiles(files);
        fileInput.value = null;
    });

    // Initialize
    loadPhotos();
    renderCarousel();
    renderDropzonePreviews();

    // ==========================================================================
    // --- 8. GIFT BOX CLICK -> OPEN CAROUSEL (autoplay slideshow) ---
    // ==========================================================================
    const giftBox = document.getElementById('giftBoxElement');
    const carouselModal = document.getElementById('carouselModal');
    const carouselView = document.getElementById('carouselView');
    const carouselIndicators = document.getElementById('carouselIndicators');
    const carouselClose = document.getElementById('carouselClose');

    let carouselSlides = [];
    let carouselIndex = 0;
    let carouselTimer = null;
    const AUTOPLAY_INTERVAL = 3500; // ms
    let pendingDeleteIndex = null;

    const defaultPhotos = [
        'assets/images/gf1.jpg',
        'assets/images/gf2.jpg',
        'assets/images/gf3.jpg',
        'assets/images/gf4.jpg',
        'assets/images/gf5.jpg'
    ];

    function openCarousel() {
        // Build slides: prefer userPhotos, otherwise defaultPhotos
        carouselSlides = (userPhotos && userPhotos.length) ? userPhotos.slice() : defaultPhotos.slice();
        if (!carouselSlides.length) return;

        // Clear existing
        carouselView.innerHTML = '';
        carouselIndicators.innerHTML = '';

        carouselSlides.forEach((src, i) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            if (i === 0) slide.classList.add('active');

            const img = document.createElement('img');
            img.src = src;
            img.alt = `Memory ${i+1}`;
            slide.appendChild(img);

            // Add delete button to slide when source is a user-uploaded photo
            const delSlideBtn = document.createElement('button');
            delSlideBtn.className = 'carousel-delete-btn';
            delSlideBtn.title = 'Remove this photo';
            delSlideBtn.innerText = '✕';
            delSlideBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                pendingDeleteIndex = i;
                if (deleteConfirmModal) deleteConfirmModal.classList.remove('hidden');
            });
            slide.appendChild(delSlideBtn);

            carouselView.appendChild(slide);

            const dot = document.createElement('button');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => showCarouselSlide(i));
            carouselIndicators.appendChild(dot);
        });

        carouselIndex = 0;
        carouselModal.classList.remove('hidden');
        startAutoplay();
    }

    function closeCarousel() {
        stopAutoplay();
        carouselModal.classList.add('hidden');
    }

    function showCarouselSlide(index) {
        const slides = carouselView.querySelectorAll('.carousel-slide');
        const dots = carouselIndicators.querySelectorAll('button');
        if (!slides.length) return;
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        carouselIndex = index;
    }

    function nextCarouselSlide() {
        const slides = carouselView.querySelectorAll('.carousel-slide');
        if (!slides.length) return;
        const next = (carouselIndex + 1) % slides.length;
        showCarouselSlide(next);
    }

    function startAutoplay() {
        stopAutoplay();
        carouselTimer = setInterval(nextCarouselSlide, AUTOPLAY_INTERVAL);
    }

    function stopAutoplay() {
        if (carouselTimer) {
            clearInterval(carouselTimer);
            carouselTimer = null;
        }
    }

    giftBox.addEventListener('click', openCarousel);
    carouselClose.addEventListener('click', closeCarousel);

    // Pause autoplay on hover, resume on leave
    carouselModal.addEventListener('mouseover', stopAutoplay);
    carouselModal.addEventListener('mouseleave', () => { if (!carouselModal.classList.contains('hidden')) startAutoplay(); });

    // ==========================================================================
    // --- 9. LEFT-SIDE GIFT DELETE BUTTON + CONFIRMATION ---
    // ==========================================================================
    const giftDeleteBtn = document.getElementById('giftDeleteBtn');
    const deleteConfirmModal = document.getElementById('deleteConfirmModal');
    const confirmCancel = document.getElementById('confirmCancel');
    const confirmDelete = document.getElementById('confirmDelete');

    if (giftDeleteBtn) {
        giftDeleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // don't open the carousel
            pendingDeleteIndex = (!carouselModal.classList.contains('hidden')) ? (carouselIndex || 0) : 0;
            if (deleteConfirmModal) deleteConfirmModal.classList.remove('hidden');
        });
    }

    if (confirmCancel) {
        confirmCancel.addEventListener('click', (e) => {
            e.stopPropagation();
            pendingDeleteIndex = null;
            deleteConfirmModal.classList.add('hidden');
        });
    }

    if (confirmDelete) {
        confirmDelete.addEventListener('click', (e) => {
            e.stopPropagation();
            // Delete the pending index if set, otherwise fall back to current carousel index or first
            let idxToRemove = 0;
            if (pendingDeleteIndex !== null) {
                idxToRemove = pendingDeleteIndex;
            } else if (!carouselModal.classList.contains('hidden')) {
                idxToRemove = carouselIndex || 0;
            }
            pendingDeleteIndex = null;
            removePhotoAt(idxToRemove);
            // Update carousel modal if it's open
            if (!carouselModal.classList.contains('hidden')) {
                const remainingSlides = (userPhotos && userPhotos.length) ? userPhotos.length : defaultPhotos.length;
                if (remainingSlides === 0) {
                    closeCarousel();
                } else {
                    openCarousel();
                    setTimeout(() => showCarouselSlide(Math.min(idxToRemove, remainingSlides - 1)), 60);
                }
            }
            deleteConfirmModal.classList.add('hidden');
        });
    }

    // ==========================================================================
    // --- 6. WAX SEAL LOVE LETTER OPENING ---
    // ==========================================================================
    const waxSeal = document.getElementById('waxSeal');
    const envelopeContainer = document.getElementById('envelopeContainer');

    waxSeal.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering parent clicks
        envelopeContainer.classList.add('open');
    });

    // Close letter when clicking outside if open
    document.addEventListener('click', (e) => {
        if (envelopeContainer.classList.contains('open') && 
            !envelopeContainer.contains(e.target)) {
            envelopeContainer.classList.remove('open');
        }
    });

    // ==========================================================================
    // --- 7. REASONS CARD FLIP DECK ---
    // ==========================================================================
    const flipCards = document.querySelectorAll('.flip-card');
    flipCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // ==========================================================================
    // --- 8. CUTE RELATIONSHIP QUIZ ENGINE ---
    // ==========================================================================
    const currentQuizIndexEl = document.getElementById('currentQuizIndex');
    const quizProgressBar = document.getElementById('quizProgressBar');
    const questionText = document.getElementById('questionText');
    const optionsContainer = document.getElementById('optionsContainer');
    
    const quizFeedbackBox = document.getElementById('quizFeedbackBox');
    const feedbackIcon = document.getElementById('feedbackIcon');
    const feedbackTitle = document.getElementById('feedbackTitle');
    const feedbackText = document.getElementById('feedbackText');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    
    const quizQuestionBox = document.getElementById('quizQuestionBox');
    const quizResultBox = document.getElementById('quizResultBox');

    function loadQuizQuestion() {
        const questionData = quizQuestions[currentQuestionIndex];
        
        // Update labels and progress bar
        currentQuizIndexEl.innerText = currentQuestionIndex + 1;
        const progressWidth = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
        quizProgressBar.style.width = `${progressWidth}%`;

        // Hide feedback, show question box
        quizFeedbackBox.classList.add('hidden');
        quizQuestionBox.classList.remove('hidden');

        // Load texts
        questionText.innerText = questionData.question;
        optionsContainer.innerHTML = '';

        // Inject option buttons
        questionData.options.forEach((optionText, index) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.innerText = optionText;
            btn.addEventListener('click', () => checkQuizAnswer(index, btn));
            optionsContainer.appendChild(btn);
        });
    }

    function checkQuizAnswer(selectedIdx, buttonClicked) {
        const questionData = quizQuestions[currentQuestionIndex];
        const allOptionBtns = optionsContainer.querySelectorAll('.quiz-option-btn');

        // Disable all buttons to prevent double clicks
        allOptionBtns.forEach(btn => btn.style.pointerEvents = 'none');

        if (selectedIdx === questionData.correctIndex) {
            buttonClicked.classList.add('correct');
            
            // Trigger local heart explosion confetti on correct option
            triggerCorrectConfetti(buttonClicked);

            // Wait a brief second to show correctness, then show sweet feedback
            setTimeout(() => {
                quizQuestionBox.classList.add('hidden');
                quizFeedbackBox.classList.remove('hidden');
                
                feedbackIcon.innerHTML = '<i class="fa-solid fa-face-kiss-wink-heart"></i>';
                feedbackTitle.innerText = "Perfect, My Love! 💖";
                feedbackText.innerText = questionData.feedback;
            }, 800);
        } else {
            buttonClicked.classList.add('wrong');
            
            // Cute penalty shake
            buttonClicked.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                buttonClicked.style.animation = '';
                // Enable options again so she can select the correct one! (No locking her out!)
                allOptionBtns.forEach(btn => btn.style.pointerEvents = 'auto');
                buttonClicked.classList.remove('wrong');
            }, 600);
        }
    }

    nextQuestionBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            loadQuizQuestion();
        } else {
            // Show complete screen & trigger mega confetti
            showQuizResults();
        }
    });

    function showQuizResults() {
        quizFeedbackBox.classList.add('hidden');
        quizQuestionBox.classList.add('hidden');
        quizResultBox.classList.remove('hidden');
        
        // Automatically unlock virtual gift box
        const lockOverlay = document.getElementById('giftLockedOverlay');
        lockOverlay.style.opacity = '0';
        setTimeout(() => {
            lockOverlay.style.display = 'none';
        }, 500);

        // Mega heart explosion confetti
        triggerMegaLoveConfetti();
    }

    // Load first question on load
    loadQuizQuestion();

    // ==========================================================================
    // --- 9. VIRTUAL GIFT BOX OPENING & COUPONS ---
    // ==========================================================================
    const kissUnlockBtn = document.getElementById('kissUnlockBtn');
    const giftLockedOverlay = document.getElementById('giftLockedOverlay');
    const giftBoxWrapper = document.getElementById('giftBoxWrapper');
    const couponsPanel = document.getElementById('couponsPanel');

    // Kiss unlock fallback
    kissUnlockBtn.addEventListener('click', () => {
        giftLockedOverlay.style.opacity = '0';
        setTimeout(() => {
            giftLockedOverlay.style.display = 'none';
        }, 500);
        triggerMegaLoveConfetti();
    });

    // Box opening trigger
    giftBoxWrapper.addEventListener('click', () => {
        if (!giftBoxWrapper.classList.contains('open')) {
            giftBoxWrapper.classList.add('open');
            triggerMegaLoveConfetti();
        }
    });

    // Global claim coupon trigger
    window.claimCoupon = function(couponId, couponName) {
        const card = document.getElementById(couponId);
        if (card && !card.classList.contains('claimed')) {
            card.classList.add('claimed');
            triggerCorrectConfetti(card.querySelector('.coupon-badge'));
            
            // Sweet popup confirmation
            const messages = {
                'Warm Hugs': "Voucher Redeemed! 🎫 Infinite cuddles and warm hugs have been loaded onto your account. Valid forever! 💑",
                'Dream Date': "Voucher Redeemed! 🎫 I will plan and treat you to your dream date night. Get ready to dress up! 🌟",
                'Sweet Treat': "Voucher Redeemed! 🎫 Sweet treat incoming! Boba, ice cream, or cake delivered directly to you soon! 🍦",
                'Bypass Argument': "Voucher Redeemed! 🎫 The ultimate peacemaker voucher. I will immediately apologize, hug you tight, and get you chocolates! 🍫"
            };
            
            setTimeout(() => {
                alert(messages[couponName] || `You have claimed the voucher for ${couponName}! 💖`);
            }, 600);
        }
    };

    // ==========================================================================
    // --- 10. REAL-TIME CANVAS HEART CONFETTI EMITTER ---
    // ==========================================================================
    let confettiParticles = [];
    let isConfettiActive = false;

    class ConfettiHeart {
        constructor(x, y, isMega = false) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * (isMega ? 18 : 12) + 6;
            this.colors = ['#ff4d6d', '#ff758f', '#ff8fa3', '#ffb3c1', '#f7a072', '#d4af37'];
            this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
            
            // Random launch velocities
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * (isMega ? 7 : 4) + 2;
            this.vx = Math.cos(angle) * velocity;
            this.vy = Math.sin(angle) * velocity - 2; // Bias upwards
            
            this.gravity = 0.12;
            this.opacity = 1;
            this.decay = Math.random() * 0.015 + 0.01;
            this.rotation = Math.random() * Math.PI;
            this.rotationSpeed = Math.random() * 0.1 - 0.05;
        }

        draw(ctx) {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            
            const size = this.size;
            ctx.moveTo(0, size / 4);
            ctx.quadraticCurveTo(0, 0, size / 2, 0);
            ctx.quadraticCurveTo(size, 0, size, size / 4);
            ctx.quadraticCurveTo(size, size / 2, size / 2, size * 0.85);
            ctx.quadraticCurveTo(0, size / 2, 0, size / 4);
            
            ctx.fill();
            ctx.restore();
        }

        update() {
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotationSpeed;
            this.opacity -= this.decay;
        }
    }

    function triggerCorrectConfetti(element) {
        const rect = element.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        // Spawn 20 particles
        for (let i = 0; i < 20; i++) {
            confettiParticles.push(new ConfettiHeart(startX, startY, false));
        }

        if (!isConfettiActive) {
            isConfettiActive = true;
            runConfettiLoop();
        }
    }

    function triggerMegaLoveConfetti() {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        
        // Spawn 80 particles spread across center stage
        for (let i = 0; i < 90; i++) {
            const startX = screenWidth / 2 + (Math.random() * 200 - 100);
            const startY = screenHeight / 2 - 50;
            confettiParticles.push(new ConfettiHeart(startX, startY, true));
        }

        if (!isConfettiActive) {
            isConfettiActive = true;
            runConfettiLoop();
        }
    }

    function runConfettiLoop() {
        if (confettiParticles.length === 0) {
            isConfettiActive = false;
            return;
        }

        // Draw confetti particles overlayed on the heart background
        confettiParticles = confettiParticles.filter(p => p.opacity > 0);
        confettiParticles.forEach(p => {
            p.update();
            p.draw(ctx); // Draw directly on standard fixed background canvas
        });

        requestAnimationFrame(runConfettiLoop);
    }

    // Custom CSS styling animations injected directly
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-6px); }
            75% { transform: translateX(6px); }
        }
    `;
    document.head.appendChild(styleSheet);
});
