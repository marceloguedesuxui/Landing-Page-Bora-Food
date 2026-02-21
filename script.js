function clearCartFromLocalStorage() {
    localStorage.removeItem('cart');
}



function updateCartCount() {
    const cartCountElement = document.getElementById('cart_count');
    const currentCart = JSON.parse(localStorage.getItem('cart')) || []; 
    const totalItemsInCart = currentCart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = totalItemsInCart;

        if (totalItemsInCart > 0) {
            cartCountElement.style.display = 'block';
        } else {
            cartCountElement.style.display = 'none';
        }
    }
}



document.addEventListener('DOMContentLoaded', () => {
    clearCartFromLocalStorage();
    updateCartCount();
});


$(document).ready(function() {

    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('#nav_list .nav-item'); 

    $('#navbar').addClass('loaded');

   
          

    $('#nav_list a, #cta_buttons a, .btn-nav').on('click', function(event) {
        event.preventDefault(); 
        const targetId = $(this).attr('href');
        const navbarHeight = $('#navbar').outerHeight() || 96; 
        const targetOffset = $(targetId).offset().top - navbarHeight; 
        
        $('html, body').animate({
            scrollTop: targetOffset
        }, 0); 
    });


    $(window).on('scroll', function () {
        const header = $('#navbar');
        const scrollPosition = $(window).scrollTop();
        const navbarHeight = header.outerHeight() || 96;

        let activeNavItem = null;

        navItems.each(function() {
            const navItem = $(this);
            const targetId = navItem.find('a').attr('href');
            
            if (targetId && targetId.startsWith('#')) {
                const section = $(targetId);
                
                if (section.length) {
                    const sectionTop = section.offset().top - navbarHeight - 50;
                    
                    if (scrollPosition >= sectionTop) {
                        activeNavItem = navItem;
                    }
                }
            }
        });

        if (activeNavItem) {
            navItems.removeClass('active');
            activeNavItem.addClass('active');
        }
    });
 


    if (typeof Swiper !== 'undefined' && document.querySelector('.wrapper')) {
        const swiper = new Swiper('.wrapper', {
            loop: true,
            spaceBetween: 30,

            autoplay:{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter:true,
            },

            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                dynamicBullets: true,
            },

            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            breakpoints: {
                0: {
                    slidesPerView: 1,
                },
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }


    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal().reveal('#cta', {
            origin: 'left',
            duration: 2000,
            distance: '20%'
        });

        ScrollReveal().reveal('.dish', {
            origin: 'left',
            duration: 2000,
            distance: '20%'
        });

        ScrollReveal().reveal('#testimonial_chef', {
            origin: 'left',
            duration: 2000,
            distance: '20%'
        })

        ScrollReveal().reveal('.feedback', {
            origin: 'right',
            duration: 2000,
            distance: '20%'
        })

        ScrollReveal().reveal('.dish', {
            scale: 0.65,       
            duration: 1800,       
            distance: '0px',      
            easing: 'ease-out',
            interval: 200,        
            reset: true           
        });
    }

    

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.6}s`;
        observer.observe(card);
    });
});

