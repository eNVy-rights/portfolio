/* ================= DOM READY ================= */
const homeSection = document.getElementById("home");
const reveals = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".navbar a");

/* Enable reveal animations AFTER page loads */
window.addEventListener("load", () => {
  reveals.forEach(section => section.classList.add("animate"));
  revealSections(); // run once on load
});

/* SCROLL EVENTS */
window.addEventListener("scroll", () => {
  handleHeroScroll();
  revealSections();
  highlightNav();
});

/* ================= HERO SCROLL ================= */
function handleHeroScroll() {
  if (window.scrollY > 120) {
    homeSection.classList.add("scrolled");
  } else {
    homeSection.classList.remove("scrolled");
  }
}

/* ================= REVEAL SECTIONS ================= */
function revealSections() {
  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

/* ================= NAV ACTIVE LINK ================= */
function highlightNav() {
  let current = "";

  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

/* ================= PROFILE IMAGE CLICK ================= */
const profilePic = document.querySelector(".profile-pic");
if (profilePic) {
  profilePic.style.cursor = "pointer";
  profilePic.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ================= CONTACT FORM ================= */
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    this.reset();
  });
}
