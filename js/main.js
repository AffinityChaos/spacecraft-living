gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const hamburgerBtn = document.getElementById('hamburger-btn');
const navbarPopup = document.getElementById('navbar-popup');
const header = document.querySelector('header');

let isOpen = false;

if (hamburgerBtn){
    hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('-rotate-90');
    hamburgerBtn.classList.toggle('menu-open');

    if (!isOpen) {
        navbarPopup.classList.remove('navbar-hide');
        navbarPopup.classList.add('navbar-show');
        header.classList.remove('bg-white'); // prevent scroll bg clash
    } else {
        navbarPopup.classList.remove('navbar-show');
        navbarPopup.classList.add('navbar-hide');
    }
    console.log(isOpen);
    isOpen = !isOpen;
});
}

const collectinSwiper = new Swiper('.collection-swiper', {
    loop: true,
    centeredSlides: true,

    speed: 4000,
    freeMode: true,
    freeModeMomentum: false,

    slidesPerView: 1.2,
    spaceBetween: 24,
    breakpoints: {
        768: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 2.2,
            spaceBetween: 30,
        },
    },
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    grabCursor: true,
});
const siteSwiper = new Swiper('.site-swiper', {
    loop: true,
    centeredSlides: true,
    speed: 4000,
    freeMode: true,
    freeModeMomentum: false,

    slidesPerView: 1.2,
    spaceBetween: 24,
    breakpoints: {
        768: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3,
            spaceBetween: 30,
        },
    },
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    grabCursor: true,
});
const homesSwiper = new Swiper('.homes-swiper', {
    loop: true,
    centeredSlides: true,

    speed: 4000,
    freeMode: true,
    freeModeMomentum: false,

    slidesPerView: 1.2,
    spaceBetween: 24,
    breakpoints: {
        768: {
            slidesPerView: 1,
        },
        1024: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3.3,
            spaceBetween: 30,
        },
    },
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    grabCursor: true,
});
