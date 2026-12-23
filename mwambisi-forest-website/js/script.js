/**
 * Mwambisi Forest Secondary School — Official Website Script
 * Centralized configuration and Vanilla ES6+ interactivity.
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initGalleryAndLightbox();
  initBackToTop();
});

/**
 * Sticky header, mobile hamburger menu, smooth scroll, and active section indicator.
 */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id], footer[id]");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (primaryNav && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
      }
    });
  });

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }

    let currentId = "home";
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.getAttribute("id") || "home";
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });
}

/**
 * Gallery category filtering and accessible lightbox modal.
 */
function initGalleryAndLightbox() {
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  let visibleItems = [...galleryItems];
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || visibleItems.length === 0) return;
    currentIndex = index;
    const item = visibleItems[currentIndex];
    const img = item.querySelector("img");
    const caption = item.querySelector("figcaption");
    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxCaption && caption) {
      lightboxCaption.textContent = caption.textContent;
    }
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  function showNext() {
    if (visibleItems.length === 0) return;
    openLightbox((currentIndex + 1) % visibleItems.length);
  }

  function showPrev() {
    if (visibleItems.length === 0) return;
    openLightbox((currentIndex - 1 + visibleItems.length) % visibleItems.length);
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const idx = visibleItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const idx = visibleItems.indexOf(item);
        if (idx !== -1) openLightbox(idx);
      }
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  nextBtn?.addEventListener("click", showNext);
  prevBtn?.addEventListener("click", showPrev);

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
}

/**
 * Smooth Back-to-Top button.
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");
  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
