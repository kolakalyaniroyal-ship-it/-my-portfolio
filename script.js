// =======================================
// Mobile Menu Toggle
// =======================================

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});

// Close menu after clicking a link

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("show");

    });

});

// =======================================
// Active Navigation on Scroll
// =======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// =======================================
// Back To Top Button
// =======================================

const topButton = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topButton.style.display = "flex";

    } else {

        topButton.style.display = "none";

    }

});

// Hide initially

topButton.style.display = "none";

// =======================================
// Scroll Reveal Animation
// =======================================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(
    ".skill-card, .project-card, .certificate-card, .education-card"
).forEach(card => {

    card.classList.add("hidden");

    observer.observe(card);

});

// =======================================
// Contact Form
// =======================================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    form.reset();

});

// =======================================
// Smooth Fade for Hero
// =======================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});