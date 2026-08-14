// Language Switch

const languageBtn = document.getElementById("languageBtn");

let arabic = false;

languageBtn.addEventListener("click", () => {

    arabic = !arabic;

    document.documentElement.lang = arabic ? "ar" : "en";
    document.body.dir = arabic ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {

        element.textContent = arabic
            ? element.dataset.ar
            : element.dataset.en;

    });


    document.querySelectorAll("[data-ar-placeholder]").forEach(input => {

        input.placeholder = arabic
            ? input.dataset.arPlaceholder
            : input.dataset.enPlaceholder;

    });


    languageBtn.textContent = arabic ? "EN" : "AR";

});

// Dark / Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light-mode")) {

        icon.className = "fa-solid fa-moon";

    } else {

        icon.className = "fa-solid fa-eye";

    }

});


// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});

// Smooth Scroll + Form

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {

    link.addEventListener("click", event => {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// Reservation Form

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const button = contactForm.querySelector("button");

        button.disabled = true;
        button.textContent = "Sending...";


        setTimeout(() => {

            alert("Your reservation request has been sent successfully.");

            contactForm.reset();

            button.disabled = false;
            button.textContent = "Send Reservation";

        }, 1000);

    });

}


console.log("Royal Taste website loaded successfully.");