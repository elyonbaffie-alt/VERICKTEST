// ==================== MOBILE NAVIGATION ====================
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM loaded - initializing mobile navigation');
            
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileCloseBtn = document.getElementById('mobileCloseBtn');
            const mobileNav = document.getElementById('mobileNav');
            
            console.log('Mobile nav elements:', {
                menuBtn: mobileMenuBtn ? 'Found' : 'NOT FOUND',
                closeBtn: mobileCloseBtn ? 'Found' : 'NOT FOUND',
                nav: mobileNav ? 'Found' : 'NOT FOUND'
            });
            
            if (mobileMenuBtn && mobileNav) {
                // Open mobile menu
                mobileMenuBtn.addEventListener('click', function() {
                    console.log('Hamburger clicked - opening menu');
                    mobileNav.classList.add('active');
                    document.body.style.overflow = 'hidden';
                });
                
                // Close mobile menu
                if (mobileCloseBtn) {
                    mobileCloseBtn.addEventListener('click', function() {
                        console.log('Close button clicked - closing menu');
                        mobileNav.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                }
                
                // Close when clicking links
                const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
                mobileLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        mobileNav.classList.remove('active');
                        document.body.style.overflow = '';
                    });
                });
                
                // Close with Escape key
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                        mobileNav.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                });
                
                // Close when clicking outside (on overlay)
                mobileNav.addEventListener('click', function(e) {
                    if (e.target === mobileNav) {
                        mobileNav.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                });
                
                console.log('Mobile navigation initialized successfully');
            } else {
                console.error('Mobile navigation elements missing!');
            }
        });