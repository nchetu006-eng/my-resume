// Load Saved Theme

const savedTheme = localStorage.getItem("websiteTheme");

if (savedTheme === "light") {

    document.body.classList.add("light");

}


// Theme Toggle

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {

    if (themeToggle) {

        themeToggle.textContent =
            document.body.classList.contains("light") ? "🌙" : "☀️";

    }

}

updateThemeButton();


if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light");

        const currentTheme =
            document.body.classList.contains("light") ? "light" : "dark";

        localStorage.setItem("websiteTheme", currentTheme);

        updateThemeButton();

    });

}