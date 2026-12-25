// Contact Form Validation using jQuery

$(document).ready(function() {

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        let name = $("#name").val().trim();

        let email = $("#email").val().trim();

        let message = $("#message").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (name === "" || email === "" || message === "") {

            $("#formMessage")
                .text("Please fill in all the fields.")
                .css("color", "red");

            return;

        }


        if (!emailPattern.test(email)) {

            $("#formMessage")
                .text("Please enter a valid email address.")
                .css("color", "red");

            return;

        }


        $("#formMessage")
            .text("Your form has been validated successfully!")
            .css("color", "green");


        $("#contactForm")[0].reset();

    });

});