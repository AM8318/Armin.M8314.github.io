/**
 * Progressive enhancements for the portfolio:
 * - lightweight cybersecurity symbol field in the hero
 * - restrained reveal-on-scroll transitions
 * - active navigation state and mobile menu management
 * - persistent header/back-to-top state
 */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const submitLabel = submitButton.textContent;
    const progress = contactForm.querySelector("#contact-progress");
    const result = contactForm.querySelector(".contact-result");
    const textFields = [contactForm.elements.fullName, contactForm.elements.message];

    const showResult = (state, heading, message) => {
      result.dataset.state = state;
      result.querySelector(".contact-result-icon").textContent = state === "success" ? "✓" : "!";
      result.querySelector("h3").textContent = heading;
      result.querySelector("p").textContent = message;
      result.hidden = false;

      // Keep feedback in view unless the visitor has left the form.
      const bounds = contactForm.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        result.scrollIntoView({ block: "nearest" });
      }
    };

    const showUnconfirmed = () => showResult(
      "error",
      "Delivery Unconfirmed",
      "Your message may have been received, but I couldn't confirm delivery. Your entries are still here. Please check before sending again."
    );

    for (const field of textFields) {
      field.addEventListener("input", () => field.setCustomValidity(""));
    }

    contactForm.addEventListener("input", () => {
      result.hidden = true;
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitButton.disabled) return;

      for (const field of textFields) {
        if (!field.value.trim()) {
          field.setCustomValidity("Please enter more than just spaces.");
          field.reportValidity();
          return;
        }
      }

      const body = new URLSearchParams(new FormData(contactForm));
      body.set("responseMode", "json");
      result.hidden = true;
      progress.textContent = "Sending...";
      submitButton.textContent = "Sending...";
      for (const control of contactForm.elements) control.disabled = true;

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 30000);
      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body,
          signal: controller.signal
        });
        const data = await response.json();

        if (response.ok && data?.ok === true && !("probe" in data)) {
          contactForm.reset();
          showResult(
            "success",
            "Message Sent Successfully",
            "Thank you for reaching out! Your message has been received. I'll get back to you soon."
          );
        } else if (data?.ok === false) {
          const reason = typeof data.text === "string" ? data.text.trim() : "";
          showResult("error", "Message Not Sent", reason || "Please review your entries and try again.");
        } else {
          showUnconfirmed();
        }
      } catch {
        // The backend may already have saved the message. Never retry automatically.
        showUnconfirmed();
      } finally {
        window.clearTimeout(timeout);
        progress.textContent = "";
        submitButton.textContent = submitLabel;
        for (const control of contactForm.elements) control.disabled = false;
      }
    });
  }

  const getawayLightbox = document.querySelector("#getaway-lightbox");
  if (getawayLightbox) {
    const lightboxImage = getawayLightbox.querySelector(".getaway-lightbox-image");
    const lightboxTitle = getawayLightbox.querySelector("h2");
    let imageTrigger;

    document.querySelectorAll(".getaway-media-link").forEach((button) => {
      button.addEventListener("click", () => {
        const image = button.querySelector("img");
        imageTrigger = button;
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightboxTitle.textContent = button.closest(".getaway-stage").querySelector("h4").textContent;
        getawayLightbox.showModal();
        document.body.classList.add("getaway-lightbox-open");
      });
    });

    getawayLightbox.querySelector(".getaway-lightbox-close").addEventListener("click", () => {
      getawayLightbox.close();
    });
    // Backdrop and panel padding dismiss the viewer; the image remains interactive.
    getawayLightbox.addEventListener("click", (event) => {
      if (event.target === getawayLightbox) getawayLightbox.close();
    });
    // Native dialog Escape handling also fires this event and restores page scrolling.
    getawayLightbox.addEventListener("close", () => {
      document.body.classList.remove("getaway-lightbox-open");
      lightboxImage.removeAttribute("src");
      imageTrigger?.focus({ preventScroll: true });
    });
  }

  const header = document.querySelector("#site-header");
  const mobileNav = document.querySelector("#primaryNav");
  const navLinks = [...document.querySelectorAll(".navbar .nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const allRevealItems = [...document.querySelectorAll(".reveal")];
  const heroRevealItems = allRevealItems.filter((item) => item.closest("#home"));
  const scrollRevealItems = allRevealItems.filter((item) => !item.closest("#home"));
  const backToTop = document.querySelector(".back-to-top");
  const year = document.querySelector("#current-year");
  const particleLayer = document.querySelector("#cyber-particle-layer");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /**
   * Creates a limited, low-opacity data field using reusable inline SVG symbols.
   * Mobile gets fewer particles; reduced-motion users get no moving particles.
   */
  const createCyberParticles = () => {
    if (!particleLayer || motionPreference.matches) return;

    const isMobile = window.innerWidth < 576;
    const isTablet = window.innerWidth < 992;
    const particleCount = isMobile ? 6 : isTablet ? 10 : 18;
    const cloudOriginBands = isMobile
      ? [[1, 44], [50, 47]]
      : isTablet
        ? [[2, 38], [47, 47]]
        : [[2, 27], [34, 35], [72, 25]];
    const symbolIds = [
      "cyber-lock",
      "cyber-shield",
      "cyber-wifi",
      "cyber-cloud",
      "cyber-code",
      "cyber-server",
      "cyber-database",
      "cyber-key",
      "cyber-network",
      "cyber-terminal",
      "cyber-firewall",
      "cyber-fingerprint"
    ];
    const codeLabels = ["01 10", ">_ SEC", "{ }", "TLS", "AES", "SSH", "CLOUD", "NET"];
    const svgNamespace = "http://www.w3.org/2000/svg";

    particleLayer.replaceChildren();

    for (let index = 0; index < particleCount; index += 1) {
      const useTextLabel = index % 5 === 4;
      const particle = document.createElement("span");
      particle.className = useTextLabel ? "cyber-code-label" : "cyber-particle";

      // Distribute symbols beneath the visible cloud formations instead of uniformly across the viewport.
      const originBand = cloudOriginBands[index % cloudOriginBands.length];
      const xPosition = originBand[0] + Math.random() * originBand[1];
      const duration = 17 + Math.random() * 15;
      const delay = -(Math.random() * duration);
      const drift = -32 + Math.random() * 64;
      const startRotation = -15 + Math.random() * 30;
      const endRotation = -38 + Math.random() * 76;
      const opacity = 0.13 + Math.random() * 0.1;

      particle.style.setProperty("--x", `${xPosition}%`);
      particle.style.setProperty("--start-y", `${105 + Math.random() * (isMobile ? 74 : 96)}px`);
      particle.style.setProperty("--duration", `${duration}s`);
      particle.style.setProperty("--delay", `${delay}s`);
      particle.style.setProperty("--drift-x", `${drift}px`);
      particle.style.setProperty("--rotation-start", `${startRotation}deg`);
      particle.style.setProperty("--rotation-end", `${endRotation}deg`);
      particle.style.setProperty("--opacity", opacity.toFixed(2));
      particle.style.setProperty(
        "--particle-color",
        index % 3 === 0 ? "#f2f7fb" : index % 3 === 1 ? "#9cecff" : "#73aef8"
      );

      if (useTextLabel) {
        particle.style.setProperty("--size", `${0.56 + Math.random() * 0.18}rem`);
        particle.textContent = codeLabels[index % codeLabels.length];
      } else {
        particle.style.setProperty("--size", `${20 + Math.random() * (isMobile ? 8 : 16)}px`);
        const svg = document.createElementNS(svgNamespace, "svg");
        const use = document.createElementNS(svgNamespace, "use");
        use.setAttribute("href", `#${symbolIds[index % symbolIds.length]}`);
        svg.append(use);
        particle.append(svg);
      }

      particleLayer.append(particle);
    }
  };

  createCyberParticles();

  // Re-apply direct section links after layout so fixed navigation never obscures the target.
  if (window.location.hash) {
    window.requestAnimationFrame(() => {
      const directTarget = document.querySelector(window.location.hash);
      directTarget?.scrollIntoView({ block: "start", behavior: "auto" });
    });
  }

  // Rebuild only when crossing a responsive particle-count breakpoint.
  let particleMode = window.innerWidth < 576 ? "mobile" : window.innerWidth < 992 ? "tablet" : "desktop";
  let resizeTimer;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextMode = window.innerWidth < 576 ? "mobile" : window.innerWidth < 992 ? "tablet" : "desktop";
        if (nextMode === particleMode) return;
        particleMode = nextMode;
        createCyberParticles();
      }, 180);
    },
    { passive: true }
  );

  // Header and utility-control states share one passive scroll listener.
  const updateScrollState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    backToTop?.classList.toggle("is-visible", window.scrollY > 700);
  };

  updateScrollState();
  window.addEventListener("scroll", updateScrollState, { passive: true });

  // Hero content receives its existing load reveal once and is never reset by scrolling.
  heroRevealItems.forEach((item) => item.classList.add("is-visible"));

  let revealEnterObserver;
  let revealResetObserver;
  const revealEnterThreshold = 0.08;
  const revealResetThreshold = 0.05;

  /**
   * Rebuilds the section reveal observers when the motion preference changes.
   * Separate entry/reset boundaries add hysteresis and prevent edge flicker.
   */
  const initializeRevealObserver = () => {
    revealEnterObserver?.disconnect();
    revealResetObserver?.disconnect();
    revealEnterObserver = undefined;
    revealResetObserver = undefined;

    if (!("IntersectionObserver" in window) || motionPreference.matches) {
      scrollRevealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    // Reveal after a small but meaningful part of the element enters the viewport.
    revealEnterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= revealEnterThreshold) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: revealEnterThreshold, rootMargin: "-36px 0px 0px 0px" }
    );

    // Reset near the viewport edge, below the entry threshold, to prevent flicker.
    revealResetObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.intersectionRatio <= revealResetThreshold) {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: [0, revealResetThreshold], rootMargin: "0px" }
    );

    scrollRevealItems.forEach((item) => {
      revealEnterObserver.observe(item);
      revealResetObserver.observe(item);
    });
  };

  initializeRevealObserver();

  motionPreference.addEventListener("change", () => {
    particleLayer?.replaceChildren();
    createCyberParticles();
    initializeRevealObserver();
  });

  // Track the section occupying the central reading area.
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-34% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Collapse the Bootstrap navigation after a mobile destination is chosen.
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileNav?.classList.contains("show") || typeof bootstrap === "undefined") return;
      bootstrap.Collapse.getOrCreateInstance(mobileNav).hide();
    });
  });
});
