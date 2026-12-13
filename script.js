/* ==========================================================
   BOOKING LINK: change it here, and only here.
   Every "Book a call" button on the page uses this link.
   ========================================================== */
const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/Pr7c5THzqtQApDf4pTBb";


document.documentElement.classList.add("js");

// Point every "Book a call" button at the booking page (opens in a new tab)
document.querySelectorAll("[data-booking]").forEach(function (link) {
  link.href = BOOKING_URL;
  link.target = "_blank";
  link.rel = "noopener";
});

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

toggle.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
  toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  });
});

// Add a subtle line under the header once the page is scrolled
const header = document.querySelector(".site-header");
window.addEventListener("scroll", function () {
  header.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

// Gently fade sections in as they scroll into view
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add("visible"); });
}

// Keep the footer year up to date
document.getElementById("year").textContent = new Date().getFullYear();
