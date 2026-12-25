// Current Year

document.querySelectorAll(".year").forEach(function(element) {
    element.textContent = new Date().getFullYear();
});


// Active Navigation Link

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach(function(link) {

    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }

});


// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");

if (menuToggle) {

    menuToggle.addEventListener("click", function() {

        document.querySelector(".nav-links").classList.toggle("show");

    });

}


// Typing Animation

const typingElement = document.getElementById("typing");

if (typingElement) {

    const words = [
        "Student",
        "Technology Enthusiast",
        "Creative Learner"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typingElement.textContent = currentWord.substring(0, charIndex);

        let speed = deleting ? 50 : 100;

        if (!deleting && charIndex === currentWord.length) {

            deleting = true;
            speed = 1200;

        } else if (deleting && charIndex === 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}


// Scroll Reveal Animation

function revealElements() {

    const elements = document.querySelectorAll(".reveal");

    elements.forEach(function(element) {

        const position = element.getBoundingClientRect().top;

        if (position < window.innerHeight - 80) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);

window.addEventListener("load", revealElements);


// Back To Top

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {

            backToTop.style.display = "block";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// jQuery Smooth Scrolling

$(document).ready(function() {

    $("html").css("scroll-behavior", "smooth");

});