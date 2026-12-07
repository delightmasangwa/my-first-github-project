
/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MENU WHEN A LINK IS CLICKED */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   2. ACTIVE NAVIGATION LINK
===================================== */

const sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });


    navigationLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


/* =====================================
   3. AUTOMATIC COPYRIGHT YEAR
===================================== */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


/* =====================================
   4. CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!fullName || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all required fields.";

        return;

    }


    // Replace this with your actual email address

    const myEmail = "your-email@example.com";


    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Name: " + fullName +
        "\nEmail: " + email +
        "\nPhone: " + phone +
        "\n\nMessage:\n" + message
    );


    const mailtoLink =
        "mailto:" + myEmail +
        "?subject=" + emailSubject +
        "&body=" + emailBody;


    formStatus.textContent =
        "Opening your email application...";


    window.location.href = mailtoLink;

});
