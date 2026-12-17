
// Mobile Navigation
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        const isExpanded =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        menuButton.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation" : "Close navigation"
        );

        navLinks.classList.toggle("open");
    });

    navLinks.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute(
                "aria-label",
                "Open navigation"
            );
        }
    });
}

// Contact Form
const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();

        formStatus.textContent =
            "Thank you, " + name +
            "! Your message passed validation.";

        contactForm.reset();
    });
}
