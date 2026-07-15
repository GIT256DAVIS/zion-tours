(() => {
  "use strict";

  const config = window.ZION_TOURS_CONFIG || {};
  const placeholderNumber = "+256 764110817";
  const placeholderEmail = "amanyadavis256@gmail.com";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const navToggle = $(".nav-toggle");
  const nav = $("#primary-nav");

  function closeNavigation() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    document.body.classList.remove("nav-open");
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("open", !isOpen);
    document.body.classList.toggle("nav-open", !isOpen);
  });

  $$("#primary-nav a").forEach(link => link.addEventListener("click", closeNavigation));

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeNavigation();
  });

  const header = $(".site-header");
  function updateHeader() {
    header?.classList.toggle("scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  $("#current-year").textContent = new Date().getFullYear();

  function contactIsConfigured() {
    return config.whatsappNumber &&
      config.whatsappNumber !== placeholderNumber &&
      /^\d{10,15}$/.test(config.whatsappNumber);
  }

  function emailIsConfigured() {
    return config.email &&
      config.email !== placeholderEmail &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email);
  }

  function setupContactDetails() {
    const phoneText = $("#phone-text");
    const phoneLink = $("#phone-link");
    const footerPhone = $("#footer-phone");
    const whatsappFloat = $("#whatsapp-float");
    const emailText = $("#email-text");
    const emailLink = $("#email-link");
    const footerEmail = $("#footer-email");

    if (phoneText) phoneText.textContent = config.phoneDisplay || "Add your number";
    if (footerPhone) footerPhone.textContent = config.phoneDisplay || "Add WhatsApp number";

    if (contactIsConfigured()) {
      const waUrl = `https://wa.me/${config.whatsappNumber}`;
      if (phoneLink) phoneLink.href = waUrl;
      if (footerPhone) footerPhone.href = waUrl;
      if (whatsappFloat) whatsappFloat.href = waUrl;
    } else {
      [phoneLink, footerPhone, whatsappFloat].forEach(element => {
        element?.addEventListener("click", event => {
          event.preventDefault();
          alert("Add the official Zion Tours WhatsApp number in site-config.js before hosting.");
        });
      });
    }

    if (emailText) emailText.textContent = config.email || "Add your email";
    if (footerEmail) footerEmail.textContent = config.email || "Add email address";

    if (emailIsConfigured()) {
      if (emailLink) emailLink.href = `mailto:${config.email}`;
      if (footerEmail) footerEmail.href = `mailto:${config.email}`;
    } else {
      [emailLink, footerEmail].forEach(element => {
        element?.addEventListener("click", event => {
          event.preventDefault();
          alert("Add the official Zion Tours email address in site-config.js before hosting.");
        });
      });
    }
  }

  setupContactDetails();

  const tourSelect = $("#tour-select");
  $$("[data-tour]").forEach(element => {
    element.addEventListener("click", () => {
      const selectedTour = element.dataset.tour;
      if (tourSelect && selectedTour) {
        const matchingOption = [...tourSelect.options].find(option =>
          selectedTour.toLowerCase().includes(option.text.toLowerCase()) ||
          option.text.toLowerCase().includes(selectedTour.toLowerCase())
        );
        tourSelect.value = matchingOption ? matchingOption.value : "Custom tour";
      }
    });
  });

  $$(".choose-tour").forEach(button => {
    button.addEventListener("click", () => {
      const booking = $("#booking");
      const selectedTour = button.dataset.tour;
      if (tourSelect) {
        const matchingOption = [...tourSelect.options].find(option =>
          selectedTour.toLowerCase().includes(option.text.toLowerCase().replace("3-day ", "").replace("2-day ", "").replace("4-day ", ""))
        );
        tourSelect.value = matchingOption ? matchingOption.value : "Custom tour";
      }
      booking?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const bookingForm = $("#booking-form");
  const bookingStatus = $("#booking-status");

  bookingForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    if (!contactIsConfigured()) {
      bookingStatus.textContent = "Add the official WhatsApp number in site-config.js before using this form.";
      return;
    }

    const data = new FormData(bookingForm);
    const message = [
      `Hello ${config.businessName || "Zion Tours"},`,
      "",
      "I would like to request a tour quotation.",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Country: ${data.get("country")}`,
      `Travellers: ${data.get("travellers")}`,
      `Preferred trip: ${data.get("tour")}`,
      `Travel date: ${data.get("date") || "Flexible / not selected"}`,
      `Additional details: ${data.get("message") || "None provided"}`,
      "",
      "Please send me the available itinerary and quotation."
    ].join("\n");

    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
    bookingStatus.textContent = "Opening WhatsApp with your trip request…";
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  const donationForm = $("#donation-enquiry-form");
  const donationStatus = $("#donation-status");

  donationForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!donationForm.reportValidity()) return;

    const data = new FormData(donationForm);
    const subject = `Community project enquiry — ${data.get("project")}`;
    const body = [
      `Hello ${config.businessName || "Zion Tours"},`,
      "",
      "I would like verified information about a community-support project.",
      `Name: ${data.get("donorName")}`,
      `Email: ${data.get("donorEmail")}`,
      `Project: ${data.get("project")}`,
      `Message: ${data.get("donorMessage") || "Please send the project's verification, budget and approved donation methods."}`,
      "",
      "Please include the beneficiary details, project budget, accountability process and official payment channel."
    ].join("\n");

    if (emailIsConfigured()) {
      donationStatus.textContent = "Opening your email application…";
      window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    if (contactIsConfigured()) {
      donationStatus.textContent = "Opening WhatsApp with your enquiry…";
      window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
      return;
    }

    donationStatus.textContent = "Add the official email or WhatsApp number in site-config.js before using this form.";
  });

  const dateInput = $('input[name="date"]');
  if (dateInput) {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().split("T")[0];
  }

  function initCarousel(carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-track img")];
    const dotsContainer = carousel.querySelector(".carousel-dots");
    const prevBtn = carousel.querySelector(".carousel-prev");
    const nextBtn = carousel.querySelector(".carousel-next");

    if (!track || slides.length <= 1) return;

    let current = 0;
    let autoplayTimer = null;
    const INTERVAL = 4000;

    function buildDots() {
      if (!dotsContainer) return;
      dotsContainer.innerHTML = "";
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
        dot.addEventListener("click", () => goTo(idx));
        dotsContainer.appendChild(dot);
      });
    }

    function updateDots() {
      const dots = dotsContainer ? [...dotsContainer.children] : [];
      dots.forEach((dot, idx) => dot.classList.toggle("active", idx === current));
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      updateDots();
    }

    function next() {
      goTo(current + 1);
    }

    function prev() {
      goTo(current - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(next, INTERVAL);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    prevBtn?.addEventListener("click", () => { prev(); startAutoplay(); });
    nextBtn?.addEventListener("click", () => { next(); startAutoplay(); });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", startAutoplay);

    buildDots();
    goTo(0);
    startAutoplay();
  }

  $$(".carousel").forEach(initCarousel);
})();
