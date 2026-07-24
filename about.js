/* ==========================================
   STOCKSIM - ABOUT PAGE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==============================
       GO TO TOP BUTTON
    ============================== */

    const topBtn = document.getElementById("topBtn");

    function toggleTopButton() {

        if (window.scrollY > 300) {

            topBtn.classList.add("show");

        } else {

            topBtn.classList.remove("show");

        }

    }

    window.addEventListener("scroll", toggleTopButton);

    // Check button visibility when page loads
    toggleTopButton();

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    /* ==============================
       SCROLL REVEAL ANIMATION
    ============================== */

    const reveals = document.querySelectorAll(".reveal");

    function revealElements() {

        const windowHeight = window.innerHeight;
        const revealPoint = 120;

        reveals.forEach((element) => {

            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {

                element.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", revealElements);

    revealElements();

    /* ==============================
       HERO BUTTON HOVER EFFECT
    ============================== */

    const heroBtn = document.querySelector(".hero-btn");

    if (heroBtn) {

        heroBtn.addEventListener("mouseenter", () => {

            heroBtn.style.transform = "translateY(-6px) scale(1.03)";

        });

        heroBtn.addEventListener("mouseleave", () => {

            heroBtn.style.transform = "translateY(0) scale(1)";

        });

    }

    /* ==============================
       ROADMAP CARD ANIMATION
    ============================== */

    const roadmapCards = document.querySelectorAll(".roadmap-item");

    roadmapCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    /* ==============================
       FEATURE CARD ANIMATION
    ============================== */

    const featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

});