/* ==========================================================
   ENSANA
   SCRIPT.JS
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
       ELEMENTOS
    ====================================================== */

    const header = document.querySelector(".header");

    const menuButton = document.querySelector(".menu-mobile");

    const closeButton = document.querySelector(".close-menu");

    const overlay = document.querySelector(".menu-overlay");

    const mobileLinks = document.querySelectorAll(".mobile-nav a");

    const allLinks = document.querySelectorAll('a[href^="#"]');

    let lastScroll = 0;

    /* ======================================================
       MENU MOBILE
    ====================================================== */

    function openMenu(){

        overlay.classList.add("active");

        document.body.classList.add("menu-open");

    }

    function closeMenu(){

        overlay.classList.remove("active");

        document.body.classList.remove("menu-open");

    }

    if(menuButton){

        menuButton.addEventListener("click", openMenu);

    }

    if(closeButton){

        closeButton.addEventListener("click", closeMenu);

    }

    overlay.addEventListener("click",(e)=>{

        if(e.target===overlay){

            closeMenu();

        }

    });

    mobileLinks.forEach(link=>{

        link.addEventListener("click",closeMenu);

    });

    /* ======================================================
       SCROLL SUAVE
    ====================================================== */

    allLinks.forEach(link=>{

        link.addEventListener("click",function(e){

            const target = document.querySelector(this.getAttribute("href"));

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",
                block:"start"

            });

        });

    });

    /* ======================================================
       HEADER AO ROLAR
    ====================================================== */

    function updateHeader() {

        const currentScroll = window.pageYOffset;

        if (currentScroll > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

        if (currentScroll > lastScroll && currentScroll > 120) {

            header.classList.remove("show");
            header.classList.add("hide");

        } else {

            header.classList.remove("hide");
            header.classList.add("show");

        }

        lastScroll = currentScroll <= 0 ? 0 : currentScroll;

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();

    /* ======================================================
       ANIMAÇÃO AO ENTRAR NA TELA
    ====================================================== */

    const animatedElements = document.querySelectorAll(

        ".card, .beneficio, .card-especialidade, .about-content, .about-image"

    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("slide-up");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        animatedElements.forEach((element) => {

            observer.observe(element);

        });

    } else {

        animatedElements.forEach((element) => {

            element.classList.add("slide-up");

        });

    }

    /* ======================================================
       BOTÃO ESC
    ====================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });

/* ======================================================
   SWIPER ESPECIALIDADES
====================================================== */

const especialidadesSwiper = new Swiper(".especialidadesSwiper", {

    loop: true,

    speed: 900,

    spaceBetween: 30,

    centeredSlides: true,

    grabCursor: true,

    autoplay: {

        delay: 4500,

        disableOnInteraction: false,

        pauseOnMouseEnter: true

    },

    pagination: {

        el: ".swiper-pagination",

        clickable: true

    },

    navigation: {

        nextEl: ".swiper-button-next",

        prevEl: ".swiper-button-prev"

    },

    breakpoints: {

        0: {

            slidesPerView: 1,

            spaceBetween: 20

        },

        768: {

            slidesPerView: 2,

            spaceBetween: 25

        },

        1200: {

            slidesPerView: 3,

            spaceBetween: 30

        }

    }

});

});