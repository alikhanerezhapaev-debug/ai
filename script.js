/* ============================================================
   script.js — FoodDash Landing Page
   Handles: mobile nav toggle, modal open/close, form submit
   ============================================================ */

(function () {
  "use strict";

  /* ---- Selectors ---- */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const orderBtn = document.getElementById("orderBtn");
  const modal = document.getElementById("modal");
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalSubmit = modal.querySelector(".modal__submit");

  /* ==============================================================
     1. MOBILE NAV TOGGLE
     ============================================================== */
  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    nav.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close nav when a link is clicked
  nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      nav.classList.remove("open");
    });
  });

  /* ==============================================================
     2. MODAL OPEN / CLOSE
     ============================================================== */
  function openModal() {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    // Focus first input for accessibility
    setTimeout(() => {
      const first = modal.querySelector(".modal__input");
      if (first) first.focus();
    }, 300);
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  orderBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  });

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", closeModal);

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  /* ==============================================================
     3. MODAL FORM SUBMIT
     ============================================================== */
  modalSubmit.addEventListener("click", () => {
    const inputs = modal.querySelectorAll(".modal__input");
    let valid = true;

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = "#EF4444";
        input.addEventListener(
          "input",
          () => {
            input.style.borderColor = "";
          },
          { once: true },
        );
      }
    });

    if (valid) {
      // Success feedback
      modalSubmit.textContent = "✓ Order Placed!";
      modalSubmit.style.background = "#22C55E";
      modalSubmit.disabled = true;

      setTimeout(() => {
        closeModal();
        // Reset form
        inputs.forEach((i) => (i.value = ""));
        modalSubmit.textContent = "Confirm Order";
        modalSubmit.style.background = "";
        modalSubmit.disabled = false;
      }, 1800);
    }
  });

  /* ==============================================================
     4. SUBTLE SCROLL REVEAL (hero content fades in)
     ============================================================== */
  const heroContent = document.querySelector(".hero__content");
  const heroMedia = document.querySelector(".hero__media");

  // Initial hidden state (CSS-driven via JS class)
  function addRevealStyles() {
    const style = document.createElement("style");
    style.textContent = `
      .hero__content, .hero__media {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.7s ease, transform 0.7s ease;
      }
      .hero__content.revealed, .hero__media.revealed {
        opacity: 1;
        transform: translateY(0);
      }
      .hero__media {
        transition-delay: 0.18s;
      }
    `;
    document.head.appendChild(style);
  }

  // Only add the reveal animation if reduced motion is not preferred
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addRevealStyles();
    requestAnimationFrame(() => {
      setTimeout(() => {
        heroContent && heroContent.classList.add("revealed");
        heroMedia && heroMedia.classList.add("revealed");
      }, 80);
    });
  }
})();
