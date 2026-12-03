// --------------------------------------------------
// JULIA'S PORTFOLIO - JavaScript features
// Feature 1: Mobile navigation menu toggle
// Feature 2: Contact form validation and feedback
// --------------------------------------------------

document.addEventListener("DOMContentLoaded", function () {
  // Update the footer year automatically.
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // FEATURE 1: Open and close the mobile navigation menu.
  const menuButton = document.querySelector(".menu-toggle");
  const navigationMenu = document.querySelector(".nav-links");

  if (menuButton && navigationMenu) {
    menuButton.addEventListener("click", function () {
      const menuIsOpen = navigationMenu.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(menuIsOpen));
      menuButton.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close the menu after a visitor selects a navigation link.
    navigationMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigationMenu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // FEATURE 2: Validate the contact form before showing feedback.
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    const nameInput = document.getElementById("visitorName");
    const emailInput = document.getElementById("visitorEmail");
    const messageInput = document.getElementById("visitorMessage");
    const status = document.getElementById("formStatus");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      // Clear old messages before checking the new submission.
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      status.textContent = "";
      status.className = "form-status";

      let formIsValid = true;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter a name with at least 2 characters.";
        formIsValid = false;
      }

      if (!emailInput.validity.valid || emailInput.value.trim() === "") {
        emailError.textContent = "Please enter a valid email address.";
        formIsValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Please enter a message with at least 10 characters.";
        formIsValid = false;
      }

      if (!formIsValid) {
        status.textContent = "Please correct the highlighted fields and try again.";
        status.classList.add("error");
        return;
      }

      status.textContent =
        "The form passed validation! This demonstration form does not send or store messages.";
      status.classList.add("success");
      contactForm.reset();
    });
  }
});
