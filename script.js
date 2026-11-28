var fullName = "Muhammad Zunair Azeem";

var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");   // show or hide the menu
});

var links = navLinks.querySelectorAll("a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

var navbar = document.querySelector(".navbar");
window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
});

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof particlesJS !== "undefined" && !reduceMotion) {
  var isMobile = window.innerWidth < 800;
  particlesJS("particles-js", {
    particles: {
      number: { value: isMobile ? 28 : 65, density: { enable: true, value_area: 900 } },
      color: { value: "#66856A" },
      shape: { type: "circle" },
      opacity: { value: 0.55 },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 140, color: "#66856A", opacity: 0.35, width: 1 },
      move: { enable: true, speed: 1.3, out_mode: "out" }
    },
    interactivity: {
      detect_on: "window",
      events: {
        onhover: { enable: !isMobile, mode: "repulse" },
        onclick: { enable: true, mode: "push" }
      },
      modes: { repulse: { distance: 110, duration: 0.4 }, push: { particles_nb: 3 } }
    },
    retina_detect: true
  });
}

if (typeof Typed !== "undefined" && !reduceMotion) {
  new Typed("#typed", {
    strings: [
      "Software Engineering Student",
      "Data Analyst",
      "Web Developer",
      "Software Engineering Student | Data Analyst | Web Developer"
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1400,
    loop: true
  });
}

if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-text > *", { y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" });
  gsap.from(".hero-photo", { scale: 0.85, opacity: 0, duration: 1, delay: 0.2, ease: "back.out(1.4)" });

  gsap.utils.toArray(".section-title, .card, .contact-info").forEach(function (item) {
    gsap.from(item, {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "transform,opacity",   // let Vanilla-Tilt control transform afterwards
      scrollTrigger: { trigger: item, start: "top 90%", once: true }
    });
  });

  // Progress bar at the top grows while you scroll
  gsap.to("#progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 }
  });
}

var form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formSuccess").textContent = "";

  if (name === "") {
    document.getElementById("nameError").textContent = "Please enter your name.";
    valid = false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email.";
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
    valid = false;
  }

  if (valid) {
    document.getElementById("formSuccess").textContent = "Thank you, " + name + "! Your message was sent successfully.";
    form.reset();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
