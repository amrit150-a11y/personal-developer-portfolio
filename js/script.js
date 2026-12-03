
/* =========================================
   AMRIT SINGH - PORTFOLIO JAVASCRIPT
========================================= */

/* 1. MOBILE NAVIGATION */

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

if (navbar && navLinks) {

    // Create mobile menu button automatically
    const menuButton = document.createElement("button");

    menuButton.className = "nav-toggle";
    menuButton.type = "button";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "nav-menu");

    navLinks.id = "nav-menu";

    navbar.appendChild(menuButton);

    // Toggle menu
    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");

        });

    });

    // Close menu with Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        }

    });

}


/* 2. BACK TO TOP BUTTON */

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.innerHTML = "↑";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

// Show button when scrolling
window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

// Scroll to top
backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* 3. ACTIVE NAVIGATION HIGHLIGHT */

const pageSections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {

                link.classList.remove("active-link");

                if (link.getAttribute("href") === `#${entry.target.id}`) {
                    link.classList.add("active-link");
                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

pageSections.forEach(section => {
    observer.observe(section);
});


/* 4. AUTOMATIC FOOTER YEAR */

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* 5. CONSOLE MESSAGE */

console.log(
    "%c Welcome to Amrit Singh's Portfolio! ",
    "background: #2449f0; color: white; padding: 10px; font-size: 14px;"
);
