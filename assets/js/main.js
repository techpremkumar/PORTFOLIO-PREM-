(function () {
  "use strict";

  const header = document.getElementById("header");
  const sections = Array.from(document.querySelectorAll("main section"));
  const desktopNav = document.querySelector(".nav-menu");

  if (!header || !desktopNav) return;

  // Create a mobile copy of the primary navigation.
  const mobileNav = desktopNav.cloneNode(true);
  mobileNav.className = "mobile-nav d-lg-none";
  mobileNav.setAttribute("aria-label", "Mobile navigation");

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "mobile-nav-toggle d-lg-none";
  toggle.setAttribute("aria-label", "Toggle navigation");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = '<i class="icofont-navigation-menu" aria-hidden="true"></i>';

  const overlay = document.createElement("div");
  overlay.className = "mobile-nav-overly";
  overlay.setAttribute("aria-hidden", "true");

  document.body.append(toggle, mobileNav, overlay);

  function closeMobileNav() {
    document.body.classList.remove("mobile-nav-active");
    toggle.setAttribute("aria-expanded", "false");
    const icon = toggle.querySelector("i");
    if (icon) icon.className = "icofont-navigation-menu";
    overlay.style.display = "none";
  }

  function openMobileNav() {
    document.body.classList.add("mobile-nav-active");
    toggle.setAttribute("aria-expanded", "true");
    const icon = toggle.querySelector("i");
    if (icon) icon.className = "icofont-close";
    overlay.style.display = "block";
  }

  function setActiveLink(hash) {
    document.querySelectorAll(".nav-menu li, .mobile-nav li").forEach((item) => {
      item.classList.toggle("active", item.querySelector('a[href="' + hash + '"]') !== null);
    });
  }

  function showSection(hash, updateUrl) {
    if (hash === "#header" || !hash) {
      header.classList.remove("header-top");
      sections.forEach((section) => section.classList.remove("section-show"));
      setActiveLink("#header");
      if (updateUrl && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      closeMobileNav();
      return;
    }

    const target = document.querySelector(hash);
    if (!target || !target.matches("main section")) return;

    header.classList.add("header-top");
    sections.forEach((section) => section.classList.toggle("section-show", section === target));
    setActiveLink(hash);
    if (updateUrl) window.history.replaceState(null, "", hash);
    closeMobileNav();
    target.scrollTop = 0;
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor) {
      const hash = anchor.getAttribute("href");
      if (hash && (hash === "#header" || document.querySelector(hash))) {
        event.preventDefault();
        showSection(hash, true);
      }
    }
  });

  toggle.addEventListener("click", () => {
    if (document.body.classList.contains("mobile-nav-active")) closeMobileNav();
    else openMobileNav();
  });

  overlay.addEventListener("click", closeMobileNav);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileNav();
  });

  // Restore a directly opened section URL, such as /#projects.
  if (window.location.hash && document.querySelector(window.location.hash)) {
    showSection(window.location.hash, false);
  } else {
    setActiveLink("#header");
  }
})();