/* =========================================================
   Balanse — site interactions
   ========================================================= */

(function () {
  "use strict";

  var CONTACT_EMAIL = "hello@balanse.ph";

  /* ---------- Footer year ---------- */

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Header on scroll ---------- */

  var header = document.querySelector("[data-header]");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Mobile navigation ---------- */

  var nav = document.getElementById("site-nav");
  var navToggle = document.querySelector(".nav-toggle");

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var willOpen = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", willOpen);
      navToggle.setAttribute("aria-expanded", String(willOpen));
      navToggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("pointerdown", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    var desktopQuery = window.matchMedia("(min-width: 781px)");
    var handleDesktop = function (event) {
      if (event.matches) closeNav();
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* ---------- Scroll spy ---------- */

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"]:not(.btn)')
  );
  var navSections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && navSections.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    navSections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ---------- Pricing toggle ---------- */

  var billingButtons = document.querySelectorAll("[data-billing]");
  var priceEls = document.querySelectorAll(".price[data-monthly]");
  var billingNotes = document.querySelectorAll(".billing-note");

  billingButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var mode = button.getAttribute("data-billing");
      var isAnnual = mode === "annual";

      billingButtons.forEach(function (btn) {
        var active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      priceEls.forEach(function (price) {
        price.textContent = price.getAttribute(isAnnual ? "data-annual" : "data-monthly");
      });

      billingNotes.forEach(function (note) {
        note.textContent = isAnnual
          ? "Billed yearly."
          : "Billed monthly.";
      });
    });
  });

  /* ---------- Visual explorers ---------- */

  document.querySelectorAll("[data-explorer]").forEach(function (explorer) {
    var tabs = Array.prototype.slice.call(explorer.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(explorer.querySelectorAll('[role="tabpanel"]'));
    var paramName = explorer.getAttribute("data-explorer");

    if (!tabs.length || !panels.length) return;

    function activate(tab, updateUrl) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
      });

      panels.forEach(function (panel) {
        panel.classList.toggle("is-active", panel.id === tab.getAttribute("aria-controls"));
      });

      if (updateUrl && paramName && tab.getAttribute("data-key")) {
        var url = new URL(window.location.href);
        url.searchParams.set(paramName, tab.getAttribute("data-key"));
        window.history.replaceState(null, "", url);
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activate(tab, true);
      });

      tab.addEventListener("keydown", function (event) {
        var next = null;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          next = tabs[(index + 1) % tabs.length];
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          next = tabs[(index - 1 + tabs.length) % tabs.length];
        } else if (event.key === "Home") {
          next = tabs[0];
        } else if (event.key === "End") {
          next = tabs[tabs.length - 1];
        }

        if (!next) return;
        event.preventDefault();
        next.focus();
        activate(next, true);
      });
    });

    var requested = paramName ? new URLSearchParams(window.location.search).get(paramName) : null;

    if (!requested && paramName === "service") {
      var audienceParam = new URLSearchParams(window.location.search).get("audience");
      if (audienceParam) requested = "who-" + audienceParam;
    }

    var initial = requested
      ? tabs.find(function (tab) {
          return tab.getAttribute("data-key") === requested;
        })
      : null;
    var selectedTab = initial || tabs.find(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    }) || tabs[0];

    activate(selectedTab, false);

    var picker = explorer.querySelector('[role="tablist"]');

    if (initial && picker && picker.scrollWidth > picker.clientWidth) {
      initial.scrollIntoView({ inline: "center", block: "nearest" });
    }
  });

  /* ---------- Service / audience accordions ---------- */

  var accordionItems = Array.prototype.slice.call(document.querySelectorAll(".accordion-item"));

  if (accordionItems.length) {
    accordionItems.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;

        var group = item.closest(".accordion-group");
        if (group) {
          Array.prototype.forEach.call(group.querySelectorAll(".accordion-item"), function (other) {
            if (other !== item) other.open = false;
          });
        }

        var key = item.getAttribute("data-key");
        if (key) {
          var url = new URL(window.location.href);
          url.searchParams.set("service", key);
          window.history.replaceState(null, "", url);
        }
      });
    });

    var accordionParams = new URLSearchParams(window.location.search);
    var requestedKey = accordionParams.get("service");

    if (!requestedKey && accordionParams.get("audience")) {
      requestedKey = "who-" + accordionParams.get("audience");
    }

    if (requestedKey) {
      var requestedItem = accordionItems.find(function (item) {
        return item.getAttribute("data-key") === requestedKey;
      });

      if (requestedItem) {
        var requestedGroup = requestedItem.closest(".accordion-group");
        if (requestedGroup) requestedGroup.open = true;
        requestedItem.open = true;
        requestedItem.scrollIntoView({ block: "center" });
      }
    }
  }

  /* ---------- Plan links prefill ---------- */

  var planInput = document.getElementById("plan");
  var planNote = document.getElementById("plan-note");
  var requestedPlan = new URLSearchParams(window.location.search).get("plan");
  var allowedPlans = ["Starter", "Growth", "Complete"];

  if (planInput && planNote && requestedPlan && allowedPlans.indexOf(requestedPlan) !== -1) {
    planInput.value = requestedPlan + " plan";
    planNote.hidden = false;
    planNote.textContent =
      "Selected: " + requestedPlan + " plan. We'll confirm the final scope before we begin.";
  }

  /* ---------- Contact form ---------- */

  var form = document.getElementById("consult-form");

  if (form) {
    var status = document.getElementById("form-status");
    var nameField = form.elements.name;
    var emailField = form.elements.email;
    var phoneField = form.elements.phone;
    var messageField = form.elements.message;

    var fields = [
      {
        el: nameField,
        validate: function (value) {
          return value.trim().length >= 2;
        },
        message: "Please share your name."
      },
      {
        el: emailField,
        validate: function (value) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
        },
        message: "Please enter a valid email address."
      },
      {
        el: phoneField,
        validate: function (value) {
          if (!value.trim()) return true;
          return value.replace(/\D/g, "").length >= 7;
        },
        message: "Please enter a valid mobile number, or leave it blank."
      },
      {
        el: messageField,
        validate: function (value) {
          return value.trim().length >= 10;
        },
        message: "Tell us a little about your business (at least 10 characters)."
      }
    ];

    function errorElement(field) {
      return document.getElementById(field.el.id + "-error") || null;
    }

    function setFieldError(field, message) {
      var el = field.el;
      var error = errorElement(field);

      if (message) {
        el.setAttribute("aria-invalid", "true");
        el.setAttribute("aria-describedby", field.el.id + "-error");
        if (error) error.textContent = message;
      } else {
        el.removeAttribute("aria-invalid");
        el.removeAttribute("aria-describedby");
        if (error) error.textContent = "";
      }
    }

    fields.forEach(function (field) {
      field.el.addEventListener("input", function () {
        if (field.el.getAttribute("aria-invalid") === "true" && field.validate(field.el.value)) {
          setFieldError(field, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (status) {
        status.textContent = "";
        status.classList.remove("is-error");
      }

      var firstInvalid = null;

      fields.forEach(function (field) {
        var valid = field.validate(field.el.value);
        setFieldError(field, valid ? "" : field.message);
        if (!valid && !firstInvalid) firstInvalid = field.el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (status) {
          status.textContent = "Please check the highlighted fields and try again.";
          status.classList.add("is-error");
        }
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var service = String(data.get("service") || "").trim();
      var plan = String(data.get("plan") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Free consult request: " + name + (plan ? " (" + plan + ")" : "");
      var lines = [
        "Hi Balanse team,",
        "",
        "I'd like to book a free 20-minute consult.",
        "",
        "Name: " + name,
        "Email: " + email,
        "WhatsApp / mobile: " + (phone || "Not provided"),
        "Service: " + service
      ];

      if (plan) lines.push("Plan: " + plan);

      lines = lines.concat(["", "About my business:", message, "", "Thanks!"]);
      var body = lines.join("\n");

      if (status) {
        status.textContent =
          "Salamat, " + name.split(" ")[0] + "! Opening your email app to send the request. " +
          "If nothing happens, email us at " + CONTACT_EMAIL + ".";
      }

      window.location.href =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
