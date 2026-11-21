
const contactForm = document.getElementById("contactForm");
const response = document.getElementById("response");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    response.textContent =
        "Thank you for visiting my website! Your message has been received.";

    contactForm.reset();

});
