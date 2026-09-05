/* Visioned Cleaning - Main Website JavaScript */

(function () {
  "use strict";

  function byId(id) {
    return document.getElementById(id);
  }

  function updateBodyScrollLock() {
    document.body.style.overflow =
      document.querySelector(".modal-overlay.open") ? "hidden" : "";
  }

  /* ---------- MODALS ---------- */

  window.openModal = function (id) {
    var modal = byId(id);

    if (!modal) {
      console.warn("Modal not found:", id);
      return;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    updateBodyScrollLock();

    var field = modal.querySelector(
      "input:not([type='hidden']), select, textarea"
    );

    if (field) {
      setTimeout(function () {
        field.focus();
      }, 50);
    }
  };

  window.closeModal = function (id) {
    var modal = byId(id);

    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    updateBodyScrollLock();
  };

  document.querySelectorAll(".modal-overlay").forEach(function (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        window.closeModal(modal.id);
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      document
        .querySelectorAll(".modal-overlay.open")
        .forEach(function (modal) {
          window.closeModal(modal.id);
        });

      window.closeMenu();
    }
  });

  /* ---------- RESIDENTIAL / COMMERCIAL PAGE SWITCHER ---------- */

  window.showServicePage = function (pageId) {
    var home = byId("home");
    var residential = byId("residential-page");
    var commercial = byId("commercial-page");
    var topbar = byId("serviceTopbar");
    var resTab = byId("resTab");
    var comTab = byId("comTab");

    if (residential) {
      residential.classList.remove("active-page");
    }

    if (commercial) {
      commercial.classList.remove("active-page");
    }

    if (resTab) {
      resTab.classList.remove("active");
    }

    if (comTab) {
      comTab.classList.remove("active");
      comTab.classList.remove("commercial-tab");
    }

    if (pageId === "home") {
      if (home) {
        home.style.display = "flex";
      }

      if (topbar) {
        topbar.style.display = "none";
      }

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      return;
    }

    if (home) {
      home.style.display = "none";
    }

    if (topbar) {
      topbar.style.display = "flex";
    }

    var target = byId(pageId);

    if (!target) {
      console.warn("Page not found:", pageId);
      return;
    }

    target.classList.add("active-page");

    if (pageId === "residential-page" && resTab) {
      resTab.classList.add("active");
    }

    if (pageId === "commercial-page" && comTab) {
      comTab.classList.add("active");
      comTab.classList.add("commercial-tab");
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    setTimeout(function () {
      initRevealObserver();
    }, 100);
  };

  /* ---------- SERVICE DETAILS ---------- */

  var serviceDetails = {
    standard: {
      icon: "🏠",
      title: "Standard Cleaning",
      desc:
        "Routine cleaning that keeps your home fresh, presentable, and comfortable.",
      items: [
        "Dust and wipe accessible surfaces",
        "Vacuum carpets and rugs",
        "Sweep and mop hard floors",
        "Clean and sanitize bathrooms",
        "Clean kitchen surfaces and countertops",
        "Clean exterior of appliances",
        "Empty trash",
        "General straightening and finishing touches"
      ]
    },

    deep: {
      icon: "✨",
      title: "Deep Cleaning",
      desc:
        "A detailed top-to-bottom reset for first-time service, seasonal cleaning, or homes that need extra attention.",
      items: [
        "Everything included in Standard Cleaning",
        "Detailed dusting of additional surfaces",
        "Detailed kitchen cleaning",
        "Detailed bathroom cleaning",
        "Baseboards and trim",
        "Doors and door frames",
        "Extra attention to corners and buildup",
        "Detailed floor cleaning",
        "Additional high-touch areas",
        "Thorough overall reset"
      ]
    },

    moveinout: {
      icon: "📦",
      title: "Move In / Move Out",
      desc:
        "Detailed cleaning for move-ins, move-outs, rentals, and transitions.",
      items: [
        "Kitchen cleaning",
        "Cabinet and drawer exterior cleaning",
        "Appliance exterior cleaning",
        "Bathroom cleaning and sanitizing",
        "Vacuuming throughout",
        "Sweeping and mopping floors",
        "Baseboards and trim",
        "Doors and door frames",
        "Corners and hard-to-reach areas",
        "Final-detail cleaning"
      ]
    },

    recurring: {
      icon: "🔄",
      title: "Recurring Cleaning",
      desc:
        "Weekly, bi-weekly, or monthly cleaning with a consistent checklist and dependable schedule.",
      items: [
        "Consistent cleaning checklist",
        "Kitchen maintenance",
        "Bathroom maintenance",
        "Dusting and surface cleaning",
        "Vacuuming",
        "Sweeping and mopping",
        "Trash removal",
        "High-touch area cleaning",
        "Weekly, bi-weekly, or monthly scheduling"
      ]
    }
  };

  window.showService = function (serviceKey) {
    var service = serviceDetails[serviceKey];

    if (!service) {
      console.warn("Service not found:", serviceKey);
      return;
    }

    var icon = byId("svcModalIcon");
    var title = byId("svcModalTitle");
    var desc = byId("svcModalDesc");
    var list = byId("svcModalList");

    if (icon) {
      icon.textContent = service.icon;
    }

    if (title) {
      title.textContent = service.title;
    }

    if (desc) {
      desc.textContent = service.desc;
    }

    if (list) {
      list.innerHTML = "";

      service.items.forEach(function (item) {
        var li = document.createElement("li");

        li.textContent = item;

        list.appendChild(li);
      });
    }

    window.openModal("svcModal");
  };

  /* ---------- MOBILE MENU ---------- */

  window.toggleMenu = function () {
    var menu = byId("mobMenu");
    var hamburger = byId("ham");

    if (!menu) return;

    var open = menu.classList.toggle("open");

    if (hamburger) {
      hamburger.setAttribute(
        "aria-expanded",
        open ? "true" : "false"
      );
    }
  };

  window.closeMenu = function () {
    var menu = byId("mobMenu");
    var hamburger = byId("ham");

    if (menu) {
      menu.classList.remove("open");
    }

    if (hamburger) {
      hamburger.setAttribute("aria-expanded", "false");
    }
  };

  /* ---------- NAVIGATION ---------- */

  function setupNavigation() {
    var nav = byId("mainNav");

    if (!nav) return;

    function updateNav() {
      nav.style.boxShadow =
        window.scrollY > 10
          ? "0 4px 20px rgba(26,79,160,.10)"
          : "none";
    }

    updateNav();

    window.addEventListener("scroll", updateNav, {
      passive: true
    });
  }

  /* ---------- SCROLL REVEAL ---------- */

  var revealObserver = null;

  function initRevealObserver() {
    var elements = document.querySelectorAll(".reveal");

    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("in-view");
      });

      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");

            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    elements.forEach(function (element) {
      if (!element.classList.contains("in-view")) {
        revealObserver.observe(element);
      }
    });
  }

  /* ---------- BOOKING DATE ---------- */

  function setupDatePicker() {
    var input = byId("bookDateModal");

    if (!input) return;

    var today = new Date();

    var yyyy = today.getFullYear();

    var mm = String(today.getMonth() + 1).padStart(2, "0");

    var dd = String(today.getDate()).padStart(2, "0");

    input.min = yyyy + "-" + mm + "-" + dd;
  }

  /* ---------- ACCESSIBILITY ---------- */

  function setupAccessibility() {
    document
      .querySelectorAll(".modal-overlay")
      .forEach(function (modal) {
        modal.setAttribute("aria-hidden", "true");
      });

    var hamburger = byId("ham");

    if (hamburger) {
      hamburger.setAttribute("role", "button");

      hamburger.setAttribute("tabindex", "0");

      hamburger.setAttribute(
        "aria-controls",
        "mobMenu"
      );

      hamburger.setAttribute(
        "aria-expanded",
        "false"
      );

      hamburger.addEventListener("keydown", function (event) {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();

          window.toggleMenu();
        }
      });
    }
  }

  /* ---------- HASH ROUTING ---------- */

  function setupHashNavigation() {
    function handleHash() {
      var hash = window.location.hash.replace("#", "");

      if (hash === "residential-page") {
        window.showServicePage("residential-page");
      } else if (hash === "commercial-page") {
        window.showServicePage("commercial-page");
      } else if (
        hash === "home" ||
        hash === ""
      ) {
        window.showServicePage("home");
      }
    }

    window.addEventListener(
      "hashchange",
      handleHash
    );

    var initialHash =
      window.location.hash.replace("#", "");

    if (
      initialHash === "residential-page" ||
      initialHash === "commercial-page"
    ) {
      handleHash();
    } else {
      window.showServicePage("home");
    }
  }

  /* ---------- INITIALIZE ---------- */

  function init() {
    setupNavigation();

    setupDatePicker();

    setupAccessibility();

    initRevealObserver();

    setupHashNavigation();

    console.log(
      "Visioned Cleaning JavaScript loaded successfully."
    );
  }

  if (
    document.readyState === "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      init
    );
  } else {
    init();
  }
})();
