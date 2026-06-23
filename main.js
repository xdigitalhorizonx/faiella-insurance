/* Daniel Faiella Insurance — interactions */
(function () {
  "use strict";

  // --- Mobile nav toggle ---
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    // close menu after tapping a link (mobile)
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // --- Lead form ---
  // NOTE: This is a front-end demo handler. To receive submissions, set the
  // form's `action` to a real endpoint (Formspree, Netlify Forms, your CRM,
  // etc.) and remove the preventDefault below. See README for setup.
  var form = document.getElementById("leadForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = (document.getElementById("name") || {}).value || "there";
      note.textContent =
        "Thanks, " + name.split(" ")[0] + "! Daniel will reach out shortly. (Demo form — connect a backend to go live.)";
      form.reset();
    });
  }

  // --- Footer year ---
  var y = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = y;
  });
})();
