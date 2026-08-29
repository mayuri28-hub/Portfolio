/* =========================================================
   PORTFOLIO JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const body = document.body;

    const header = document.querySelector(".header");

    const navMenu = document.getElementById("navMenu");

    const menuToggle = document.getElementById("menuToggle");

    const themeToggle = document.getElementById("themeToggle");

    const backToTop = document.getElementById("backToTop");

    const typingText = document.getElementById("typingText");

    const contactForm = document.getElementById("contactForm");

    const toast = document.getElementById("toast");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("section[id]");


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");
        }

    });


    /* Close mobile menu after clicking link */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });


    /* =====================================================
       DARK / LIGHT MODE
    ===================================================== */

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {

        body.classList.add("dark-mode");

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }


    themeToggle.addEventListener("click", () => {

        body.classList.toggle("dark-mode");

        const isDark =
            body.classList.contains("dark-mode");

        localStorage.setItem(
            "portfolio-theme",
            isDark ? "dark" : "light"
        );

        themeToggle.innerHTML = isDark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

    });


    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

    function handleScroll() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }


        /* Back to top */

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }


        /* Active navigation */

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();


    /* =====================================================
       BACK TO TOP
    ===================================================== */

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================================
    TYPING EFFECT
    ===================================================== */

/* =====================================================
   TYPING EFFECT
===================================================== */

const words = ["Frontend Developer"];

let charIndex = 0;
let deleting = false;

function typeEffect() {

    const word = words[0];

    if (!deleting) {

        typingText.textContent =
            word.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === word.length) {

            deleting = true;

            setTimeout(typeEffect, 2000);
            return;
        }

    } else {

        typingText.textContent =
            word.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();

   


    /* =====================================================
       SKILL BAR ANIMATION
    ===================================================== */

    const skillProgress =
        document.querySelectorAll(".skill-progress");


    const skillObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const width =
                            entry.target.dataset.width;

                        entry.target.style.width =
                            width;

                    }

                });

            },
            {
                threshold: 0.5
            }
        );


    skillProgress.forEach(skill => {

        skillObserver.observe(skill);

    });


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".service-card, .project-card, .skill-card, .timeline-item, .about-card, .contact-item"
        );


    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       CONTACT FORM
    ===================================================== */

    contactForm.addEventListener("submit", event => {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();


        if (
            !name ||
            !email ||
            !subject ||
            !message
        ) {

            showToast(
                "Please fill in all fields.",
                "error"
            );

            return;
        }


        if (!validateEmail(email)) {

            showToast(
                "Please enter a valid email.",
                "error"
            );

            return;
        }


        /* Demo submission */

        showToast(
            "Message submitted successfully!",
            "success"
        );


        contactForm.reset();

    });


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    function validateEmail(email) {

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(email);

    }


    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(message, type = "success") {

        const icon =
            toast.querySelector("i");

        const text =
            toast.querySelector("span");


        text.textContent = message;


        if (type === "error") {

            toast.style.background = "#dc2626";

            icon.className =
                "fa-solid fa-circle-exclamation";

        } else {

            toast.style.background = "#16a34a";

            icon.className =
                "fa-solid fa-circle-check";

        }


        toast.classList.add("show");


        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

    }


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach(anchor => {

            anchor.addEventListener("click", function(event) {

                const targetId =
                    this.getAttribute("href");

                if (targetId === "#") return;


                const target =
                    document.querySelector(targetId);

                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth"
                });

            });

        });


    /* =====================================================
       PROJECT CARD HOVER EFFECT
    ===================================================== */

    const projectCards =
        document.querySelectorAll(".project-card");


    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transition =
                "transform 0.3s ease";

        });

    });


    /* =====================================================
       PREVENT EMPTY PROJECT LINKS
    ===================================================== */

    document
        .querySelectorAll('.project-links a[href="#"]')
        .forEach(link => {

            link.addEventListener("click", event => {

                event.preventDefault();

            });

        });


    /* =====================================================
       CONSOLE MESSAGE
    ===================================================== */

    console.log(
        "%cWelcome to Mayuri's Portfolio 🚀",
        "color:#7c3aed;font-size:18px;font-weight:bold;"
    );

});