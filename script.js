// Ensure kijiye ki poora HTML load hone ke baad hi JS chale
document.addEventListener('DOMContentLoaded', function () {
    
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    // Check karte hain ki dono elements HTML me mil rahe hain ya nahi
    if (hamburgerBtn && navMenu) {
        
        hamburgerBtn.addEventListener('click', function (event) {
            // Click karne par 'active' class toggle hogi
            navMenu.classList.toggle('active');
            
            // Icon badalne ke liye (Bars '☰' se Close 'X' icon)
            const icon = hamburgerBtn.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }

            // Dropdown open hote waqt baki page par click event ko rokne ke liye
            event.stopPropagation();
        });

        // Agar user menu ke bahar kahin bhi click kare, toh menu band ho jaye
        document.addEventListener('click', function (event) {
            if (!navMenu.contains(event.target) && !hamburgerBtn.contains(event.target)) {
                navMenu.classList.remove('active');
                const icon = hamburgerBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

    } else {
        console.error("Hamburger button ya Nav Menu ke IDs match nahi ho rahe hain.");
    }
});
// ==========================================
    // UPDATED HERO SLIDER LOGIC (Smooth Swipe Lock)
    // ==========================================
    const wrapper = document.getElementById('sliderWrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('sliderDots');

    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;

    // 1. Create Dots dynamically
    if (dotsContainer && dotsContainer.innerHTML === "") {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    const dots = document.querySelectorAll('.dot');

    // 2. Function to change slide
    function goToSlide(index) {
        if (index < 0) currentIndex = totalSlides - 1;
        else if (index >= totalSlides) currentIndex = 0;
        else currentIndex = index;

        // Slide shift effect
        wrapper.style.transform = `translateX(-${currentIndex * (100 / totalSlides)}%)`;

        // Update Dots
        dots.forEach(dot => dot.classList.remove('active'));
        if(dots[currentIndex]) dots[currentIndex].classList.add('active');
    }

    // 3. Arrow Buttons (PC)
    if(nextBtn && prevBtn) {
        nextBtn.replaceWith(nextBtn.cloneNode(true)); // Purane listeners clear karne ke liye
        prevBtn.replaceWith(prevBtn.cloneNode(true));
        
        document.getElementById('nextBtn').addEventListener('click', () => {
            goToSlide(currentIndex + 1);
            resetAutoSlide();
        });
        document.getElementById('prevBtn').addEventListener('click', () => {
            goToSlide(currentIndex - 1);
            resetAutoSlide();
        });
    }

    // 4. Auto Slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000); // 5 seconds interval
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();

    // ==========================================
    // NEW SMOOTH SWIPE/DRAG LOGIC
    // ==========================================
    let startX = 0;
    let endX = 0;
    let isDragging = false;

    // Common function for Start (Touch & Mouse)
    function dragStart(e) {
        isDragging = true;
        clearInterval(autoSlideInterval); // Swipe karte waqt auto-slide pause
        startX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    }

    // Common function for Moving (Sirf track karne ke liye)
    function dragMove(e) {
        if (!isDragging) return;
        endX = e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
    }

    // Common function for End (Yahan faisla hoga ki slide change karni hai ya nahi)
    function dragEnd() {
        if (!isDragging) return;
        isDragging = false;

        const swipeDistance = startX - endX;
        const threshold = 50; // Kam se kam 50px swipe hona chahiye

        // Agar user ne sach me swipe kiya hai (click karke chhoda nahi hai)
        if (endX !== 0) {
            if (swipeDistance > threshold) {
                // Left swipe -> Next Slide
                goToSlide(currentIndex + 1);
            } else if (swipeDistance < -threshold) {
                // Right swipe -> Previous Slide
                goToSlide(currentIndex - 1);
            }
        }

        // Reset positions aur auto-slide firse shuru
        startX = 0;
        endX = 0;
        resetAutoSlide();
    }

    // Touch Events (Mobile)
    wrapper.addEventListener('touchstart', dragStart, { passive: true });
    wrapper.addEventListener('touchmove', dragMove, { passive: true });
    wrapper.addEventListener('touchend', dragEnd);

    // Mouse Events (PC Drag)
    wrapper.addEventListener('mousedown', dragStart);
    wrapper.addEventListener('mousemove', dragMove);
    wrapper.addEventListener('mouseup', dragEnd);
    wrapper.addEventListener('mouseleave', dragEnd); // Agar mouse slider ke bahar nikal jaye


    // ==========================================
// CATEGORY CLICK LOGIC
// ==========================================
window.viewCollection = function(categoryName) {
    // Abhi ke liye hum click check karne ke liye alert dikha rahe hain
    // Jab hum aage chal kar pages banayenge, toh user us category page par redirect ho jayega.
    alert(`Opening ${categoryName} Collection! Very soon we will display products here.`);
    
    // Future expansion real-world logic code reference:
    // window.location.href = `collection.html?category=${categoryName.toLowerCase()}`;
};
// ==========================================================================
// 5. PRODUCT DISPLAY LOGIC START (WHATSAPP REDIRECT & QUICK VIEW IMAGE)
// ==========================================================================

// Function 1: Direct WhatsApp Redirection
window.redirectToWhatsApp = function(productName, productPrice) {
    // Apna Jewellery Shop ka WhatsApp Number bina '+' sign ke '91' country code ke sath likhein
    const phoneNumber = "911234567890"; 
    
    // Custom message text jo automatic chat par likha hua aayega
    const message = `Hello Shine & Glow Jewellery, I am interested in purchasing this product:\n\n✨ Item: ${productName}\n💰 Price: ${productPrice}\n\nPlease share more details!`;
    
    // encodeURIComponent text ko URL friendly format me encode kar deta hai
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Naye tab me open karne ke liye
    window.open(whatsappURL, '_blank');
};

// Function 2: Open Full Image in Modal Box
window.openQuickView = function(element, event) {
    // Card par direct click hone se aur WhatsApp chalne se rokne ke liye event stop karenge
    event.stopPropagation(); 
    
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("fullImg");
    const captionText = document.getElementById("caption");
    
    // Jis eye icon par click hua hai, uske relative product card se image link nikalenge
    const card = element.closest('.product-card');
    const imgSrc = card.querySelector('.prod-img').src;
    const imgAlt = card.querySelector('.prod-img').alt;

    if(modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = imgSrc;
        if(captionText) captionText.innerHTML = imgAlt;
    }
};

// Function 3: Close Full Image Modal Box
window.closeQuickView = function() {
    const modal = document.getElementById("imageModal");
    if(modal) {
        modal.style.display = "none";
    }
};
// !!! PRODUCT DISPLAY LOGIC END !!!

// ==========================================================================
// 7. CUSTOMER REVIEWS SLIDER INTERACTIVE LOGIC START (MOBILE FIX)
// ==========================================================================
document.addEventListener('DOMContentLoaded', function() {
    const revWrapper = document.getElementById('reviewsWrapper');
    const revPrevBtn = document.getElementById('revPrevBtn');
    const revNextBtn = document.getElementById('revNextBtn');
    const revCards = document.querySelectorAll('.review-card');

    if (!revWrapper || revCards.length === 0) return;

    let revIndex = 0;
    let revAutoSlideInterval;
    const totalRevCards = revCards.length;

    // Function: Calculate Dynamic Slide Position
    function updateReviewSlide() {
        let cardsPerView = 3; // Default PC
        
        if (window.innerWidth <= 768) {
            cardsPerView = 1; // Mobile view width rules
        } else if (window.innerWidth <= 992) {
            cardsPerView = 2; // Tablet view width rules
        }

        const maxIndex = totalRevCards - cardsPerView;
        
        // Loop controls (Infinite Loop circular track)
        if (revIndex > maxIndex) revIndex = 0;
        if (revIndex < 0) revIndex = maxIndex;

        // Gap spacing calculation based on CSS definitions
        const gap = 30; 
        const cardWidth = revCards[0].getBoundingClientRect().width;
        
        // Dynamic pixel translation logic shift
        revWrapper.style.transform = `translateX(-${revIndex * (cardWidth + gap)}px)`;
    }

    // Navigation Triggers Core Handlers
    function nextReviewSlide() {
        let cardsPerView = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        if (revIndex < totalRevCards - cardsPerView) {
            revIndex++;
        } else {
            revIndex = 0; // Reset back to first slide
        }
        updateReviewSlide();
    }

    function prevReviewSlide() {
        let cardsPerView = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 992 ? 2 : 3);
        if (revIndex > 0) {
            revIndex--;
        } else {
            revIndex = totalRevCards - cardsPerView; // Skip direct to last screen view
        }
        updateReviewSlide();
    }

    // Click Actions attachment hooks listeners
    if (revNextBtn) {
        revNextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            nextReviewSlide();
            resetReviewAutoSlide();
        });
    }

    if (revPrevBtn) {
        revPrevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            prevReviewSlide();
            resetReviewAutoSlide();
        });
    }

    // ==========================================
    // ROBUST AUTO SLIDE CLOCK WORK SYSTEM
    // ==========================================
    function startReviewAutoSlide() {
        // Double initialization check protection rule
        stopReviewAutoSlide();
        revAutoSlideInterval = setInterval(function() {
            nextReviewSlide();
        }, 3500); // Har 3.5 second me horizontal swap jump trigger hoga
    }

    function stopReviewAutoSlide() {
        if (revAutoSlideInterval) {
            clearInterval(revAutoSlideInterval);
        }
    }

    function resetReviewAutoSlide() {
        stopReviewAutoSlide();
        startReviewAutoSlide();
    }

    // System Run Init
    startReviewAutoSlide();

    // ==========================================
    // TOUCH SWIPE DETECTION MECHANISM (MOBILE HANDLES)
    // ==========================================
    let revStartX = 0;
    let revEndX = 0;

    revWrapper.addEventListener('touchstart', function(e) {
        revStartX = e.touches[0].clientX;
        stopReviewAutoSlide(); // Touch karne par auto-slide temporary halt hoga safety ke liye
    }, { passive: true });

    revWrapper.addEventListener('touchmove', function(e) {
        revEndX = e.touches[0].clientX;
    }, { passive: true });

    revWrapper.addEventListener('touchend', function() {
        if (revStartX !== 0 && revEndX !== 0) {
            const swipeDistance = revStartX - revEndX;
            const threshold = 40; // Sensitivity pixels bounds limit marker

            if (swipeDistance > threshold) {
                nextReviewSlide(); // Left Swipe -> Next item
            } else if (swipeDistance < -threshold) {
                prevReviewSlide(); // Right Swipe -> Previous item
            }
        }
        // Cleanup coordinate holders for next session
        revStartX = 0;
        revEndX = 0;
        startReviewAutoSlide(); // Touch lift hone par auto-slide engine firse live ho jayega
    });

    // Mouse drag support for PC screen configurations
    let isMouseDragging = false;
    revWrapper.addEventListener('mousedown', function(e) {
        isMouseDragging = true;
        revStartX = e.pageX;
        stopReviewAutoSlide();
    });

    revWrapper.addEventListener('mousemove', function(e) {
        if (!isMouseDragging) return;
        revEndX = e.pageX;
    });

    window.addEventListener('mouseup', function() {
        if (isMouseDragging) {
            isMouseDragging = false;
            const swipeDistance = revStartX - revEndX;
            const threshold = 40;
            if (revEndX !== 0) {
                if (swipeDistance > threshold) nextReviewSlide();
                else if (swipeDistance < -threshold) prevReviewSlide();
            }
            revStartX = 0;
            revEndX = 0;
            startReviewAutoSlide();
        }
    });

    // Monitor screen resize profile updates safely
    window.addEventListener('resize', updateReviewSlide);
});
// !!! CUSTOMER REVIEWS SLIDER INTERACTIVE LOGIC END !!!
// ==========================================================================
// 8. CONTACT FORM HANDLING LOGIC START
// ==========================================================================
window.handleContactSubmit = function(event) {
    event.preventDefault(); 
    
    const clientName = document.getElementById("contactName").value;
    const clientPhone = document.getElementById("contactPhone").value;
    const clientInterest = document.getElementById("jewelInterest").value;
    
    alert(`Thank you, ${clientName}!\n\nYour query for "${clientInterest}" has been successfully recorded. Our team will contact you on ${clientPhone} very soon.`);
    
    document.getElementById("jewelleryContactForm").reset();
};
// !!! CONTACT FORM HANDLING LOGIC END !!!