// Modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    
    // Track if user is signed in
    let isUserSignedIn = false;
    
    // Function to open modal
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Function to close modal
    function closeModalFunc() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Function to mark user as signed in
    function markUserSignedIn() {
        isUserSignedIn = true;
        // Hide original home page and show authenticated home page
        document.getElementById('originalHomePage').style.display = 'none';
        showPage('authenticatedHomePage');
    }
    
    // Book Now button functionality - opens modal or goes directly to seat selection if signed in
    const bookButtons = document.querySelectorAll('.book-now-btn, .movie-book-btn');
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            if (isUserSignedIn) {
                // User is signed in, go directly to seat selection
                generateSeatGrid();
                showPage('seatSelectionPage');
            } else {
                // User not signed in, show booking modal
                openModal();
            }
        });
    });
    
    // Authenticated page book buttons
    const authenticatedBookButtons = document.querySelectorAll('.authenticated-book-btn, .authenticated-movie-book-btn');
    authenticatedBookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            generateSeatGrid();
            showPage('seatSelectionPage');
        });
    });
    
    // Profile button functionality - opens modal or profile page
    const profileButtons = document.querySelectorAll('.profile-btn');
    profileButtons.forEach(profileBtn => {
        profileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (isUserSignedIn) {
                // User is signed in, go to profile page
                showPage('profilePage');
            } else {
                // User not signed in, show booking modal
                openModal();
            }
        });
    });
    
    // Close modal when clicking close button
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    // Close modal when clicking outside (on overlay)
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunc();
        }
    });
    
    // Sign In button functionality - opens Sign In modal
    const signInBtn = document.querySelector('.sign-in-btn');
    const signInModal = document.getElementById('signInModal');
    
    if (signInBtn) {
        signInBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModalFunc(); // Close booking modal
            signInModal.classList.add('active'); // Open Sign In modal
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close Sign In modal
    function closeSignInModal() {
        signInModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Back button - returns to booking modal
    const backToBooking = document.getElementById('backToBooking');
    if (backToBooking) {
        backToBooking.addEventListener('click', function(e) {
            e.preventDefault();
            closeSignInModal();
            openModal(); // Reopen booking modal
        });
    }
    
    // Close Sign In modal when clicking outside
    signInModal.addEventListener('click', function(e) {
        if (e.target === signInModal) {
            closeSignInModal();
        }
    });
    
    // Close Sign In modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && signInModal.classList.contains('active')) {
            closeSignInModal();
        }
    });
    
    // Sign In form submission - moved to seat selection section below
    
    // Social login buttons
    const googleBtn = document.querySelector('.google-btn');
    if (googleBtn) {
        googleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            markUserSignedIn();
            alert('Signed in with Google! You can now continue booking.');
            closeSignInModal();
        });
    }
    
    const appleBtn = document.querySelector('.apple-btn');
    if (appleBtn) {
        appleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            markUserSignedIn();
            alert('Signed in with Apple! You can now continue booking.');
            closeSignInModal();
        });
    }
    
    // Register Modal functionality
    const registerModal = document.getElementById('registerModal');
    
    // Function to open Register modal
    function openRegisterModal() {
        registerModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Function to close Register modal
    function closeRegisterModal() {
        registerModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Register button in booking modal - opens Register modal
    const registerBtn = document.querySelector('.register-btn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModalFunc(); // Close booking modal
            openRegisterModal(); // Open Register modal
        });
    }
    
    // Register link in Sign In modal - opens Register modal
    const registerLink = document.getElementById('goToRegister');
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            closeSignInModal(); // Close Sign In modal
            openRegisterModal(); // Open Register modal
        });
    }
    
    // Close Register modal when clicking outside
    registerModal.addEventListener('click', function(e) {
        if (e.target === registerModal) {
            closeRegisterModal();
        }
    });
    
    // Close Register modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && registerModal.classList.contains('active')) {
            closeRegisterModal();
        }
    });
    
    // Back button in Register modal - returns to booking modal
    const backToBookingFromRegister = document.getElementById('backToBookingFromRegister');
    if (backToBookingFromRegister) {
        backToBookingFromRegister.addEventListener('click', function(e) {
            e.preventDefault();
            closeRegisterModal();
            openModal(); // Reopen booking modal
        });
    }
    
    // Sign In link in Register modal - opens Sign In modal
    const goToSignIn = document.getElementById('goToSignIn');
    if (goToSignIn) {
        goToSignIn.addEventListener('click', function(e) {
            e.preventDefault();
            closeRegisterModal(); // Close Register modal
            signInModal.classList.add('active'); // Open Sign In modal
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Register form submission
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const emailPhone = document.getElementById('registerEmailPhone').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (!name || !emailPhone || !password || !confirmPassword) {
                alert('Please fill in all fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            markUserSignedIn();
            alert('Registration successful! You can now continue booking.');
            closeRegisterModal();
            // Return to home page - user can click Book Now to continue
        });
    }
    
    // Social login buttons in Register modal
    const registerGoogleBtn = document.querySelector('.register-google-btn');
    if (registerGoogleBtn) {
        registerGoogleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            markUserSignedIn();
            alert('Registered with Google! You can now continue booking.');
            closeRegisterModal();
        });
    }
    
    const registerAppleBtn = document.querySelector('.register-apple-btn');
    if (registerAppleBtn) {
        registerAppleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            markUserSignedIn();
            alert('Registered with Apple! You can now continue booking.');
            closeRegisterModal();
        });
    }

    // Navigation buttons
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't prevent default for profile button, we handle it above
            if (!this.classList.contains('profile-btn')) {
                navButtons.forEach(btn => btn.classList.remove('active'));
                if (!this.classList.contains('events-btn') && 
                    !this.classList.contains('location-btn')) {
                    this.classList.add('active');
                }
            }
        });
    });
    
    // ============================================
    // PAGE NAVIGATION FUNCTIONS
    // ============================================
    
    // Generic function to show/hide pages
    function showPage(pageId) {
        document.querySelectorAll('.page-overlay').forEach(page => {
            page.classList.remove('active');
        });
        const page = document.getElementById(pageId);
        if (page) {
            page.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function hidePage(pageId) {
        const page = document.getElementById(pageId);
        if (page) {
            page.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    function hideAllPages() {
        document.querySelectorAll('.page-overlay').forEach(page => {
            page.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    }
    
    // ============================================
    // SEAT SELECTION PAGE
    // ============================================
    
    // Generate seat grid
    function generateSeatGrid() {
        const container = document.querySelector('.seat-grid-container');
        if (!container) return;
        
        container.innerHTML = '';
        
        const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
        const seatsPerRow = 10;
        
        rows.forEach((row, rowIndex) => {
            rows.forEach((_, seatIndex) => {
                const seat = document.createElement('div');
                seat.className = 'seat';
                seat.dataset.row = row;
                seat.dataset.seat = seatIndex + 1;
                
                // Randomly assign some seats as booked
                const isBooked = Math.random() < 0.2;
                if (isBooked) {
                    seat.classList.add('booked');
                } else {
                    seat.classList.add('available');
                }
                
                seat.style.cssText = `
                    position: absolute;
                    left: ${seatIndex * 63.23 + 0.68}px;
                    top: ${rowIndex * 83.13}px;
                    width: 63.23px;
                    height: 71.46px;
                    background: ${isBooked ? '#53B750' : '#D9D9D9'};
                    cursor: ${isBooked ? 'not-allowed' : 'pointer'};
                    border: 1px solid #000;
                `;
                
                seat.addEventListener('click', function() {
                    if (!this.classList.contains('booked')) {
                        this.classList.toggle('selected');
                        if (this.classList.contains('selected')) {
                            this.style.background = '#594242';
                        } else {
                            this.style.background = '#D9D9D9';
                        }
                    }
                });
                
                container.appendChild(seat);
            });
        });
    }
    
    // Sign In form submission - returns to home page
    const signInForm = document.querySelector('.signin-form');
    if (signInForm) {
        signInForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailPhone = document.getElementById('emailPhone').value;
            const password = document.getElementById('password').value;
            
            if (emailPhone && password) {
                markUserSignedIn();
                alert('Sign In successful! You can now continue booking.');
                closeSignInModal();
                // Return to home page - user can click Book Now to continue
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // Back from seat selection
    const backFromSeatSelection = document.getElementById('backFromSeatSelection');
    if (backFromSeatSelection) {
        backFromSeatSelection.addEventListener('click', function() {
            hidePage('seatSelectionPage');
            if (isUserSignedIn) {
                // Return to authenticated home page
                showPage('authenticatedHomePage');
            } else {
                // Return to booking modal
                openModal();
            }
        });
    }
    
    // Confirm seat selection -> go to payment gateway
    const confirmSeatSelection = document.getElementById('confirmSeatSelection');
    if (confirmSeatSelection) {
        confirmSeatSelection.addEventListener('click', function() {
            const selectedSeats = document.querySelectorAll('.seat.selected');
            if (selectedSeats.length === 0) {
                alert('Please select at least one seat');
                return;
            }
            hidePage('seatSelectionPage');
            showPage('paymentGatewayPage');
        });
    }
    
    // Screen type buttons
    const screenTypeButtons = document.querySelectorAll('.screen-type-btn');
    screenTypeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            screenTypeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ============================================
    // PAYMENT GATEWAY PAGE
    // ============================================
    
    const selectUPI = document.getElementById('selectUPI');
    if (selectUPI) {
        selectUPI.addEventListener('click', function() {
            hidePage('paymentGatewayPage');
            showPage('upiPaymentPage');
        });
    }
    
    const selectCard = document.getElementById('selectCard');
    if (selectCard) {
        selectCard.addEventListener('click', function() {
            hidePage('paymentGatewayPage');
            showPage('cardPaymentPage');
        });
    }
    
    // ============================================
    // UPI PAYMENT PAGE
    // ============================================
    
    const payWithUPI = document.getElementById('payWithUPI');
    if (payWithUPI) {
        payWithUPI.addEventListener('click', function(e) {
            e.preventDefault();
            const upiId = document.getElementById('upiId').value;
            if (!upiId) {
                alert('Please enter UPI ID');
                return;
            }
            hidePage('upiPaymentPage');
            showPage('successPage');
        });
    }
    
    // ============================================
    // CARD PAYMENT PAGE
    // ============================================
    
    const payWithCard = document.getElementById('payWithCard');
    if (payWithCard) {
        payWithCard.addEventListener('click', function(e) {
            e.preventDefault();
            const cardNumber = document.getElementById('cardNumber').value;
            const cardExpiry = document.getElementById('cardExpiry').value;
            const cardCVV = document.getElementById('cardCVV').value;
            const cardName = document.getElementById('cardName').value;
            
            if (!cardNumber || !cardExpiry || !cardCVV || !cardName) {
                alert('Please fill in all card details');
                return;
            }
            hidePage('cardPaymentPage');
            showPage('successPage');
        });
    }
    
    // ============================================
    // SUCCESS PAGE
    // ============================================
    
    const continueFromSuccess = document.getElementById('continueFromSuccess');
    if (continueFromSuccess) {
        continueFromSuccess.addEventListener('click', function() {
            hidePage('successPage');
            if (isUserSignedIn) {
                // Return to authenticated home page
                showPage('authenticatedHomePage');
            } else {
                // Return to original landing page
                hideAllPages();
                document.getElementById('originalHomePage').style.display = 'block';
            }
        });
    }
    
    // ============================================
    // PROFILE PAGE
    // ============================================
    
    // This is handled by the profileButtons forEach loop above
    
    // Home button in profile page
    const homeBtn = document.querySelector('.home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', function() {
            hidePage('profilePage');
            if (isUserSignedIn) {
                showPage('authenticatedHomePage');
            }
        });
    }
    
    // View History button
    const viewHistoryBtn = document.getElementById('viewHistoryBtn');
    if (viewHistoryBtn) {
        viewHistoryBtn.addEventListener('click', function() {
            hidePage('profilePage');
            showPage('userHistoryPage');
        });
    }
    
    // ============================================
    // USER HISTORY PAGE
    // ============================================
    
    const backHomeFromHistory = document.getElementById('backHomeFromHistory');
    if (backHomeFromHistory) {
        backHomeFromHistory.addEventListener('click', function() {
            hidePage('userHistoryPage');
            if (isUserSignedIn) {
                showPage('authenticatedHomePage');
            } else {
                showPage('profilePage');
            }
        });
    }
    
    // ============================================
    // MOVIE DETAIL PAGE
    // ============================================
    
    // Open movie detail page when clicking movie cards
    // const movieCards = document.querySelectorAll('.movie-card');
    // movieCards.forEach(card => {
    //     card.addEventListener('click', function() {
    //         showPage('movieDetailPage');
    //     });
    // });
    
    // const backHomeFromMovie = document.getElementById('backHomeFromMovie');
    // if (backHomeFromMovie) {
    //     backHomeFromMovie.addEventListener('click', function() {
    //         hidePage('movieDetailPage');
    //         if (isUserSignedIn) {
    //             showPage('authenticatedHomePage');
    //         }
    //     });
    // }
    
    // // Close pages with Escape key
    // document.addEventListener('keydown', function(e) {
    //     if (e.key === 'Escape') {
    //         const activePage = document.querySelector('.page-overlay.active');
    //         if (activePage) {
    //             activePage.classList.remove('active');
    //             document.body.style.overflow = 'auto';
    //         }
    //     }
    // });
});

