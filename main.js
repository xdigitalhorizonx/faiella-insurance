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
  // Submits to /api/contact (Vercel function), which emails Daniel via Resend
  // and sends the visitor a confirmation. See README for setup.
  var form = document.getElementById("leadForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var btn = form.querySelector('button[type="submit"]');
      var val = function (id) {
        var el = document.getElementById(id);
        return el ? el.value : "";
      };
      var data = {
        name: val("name"),
        phone: val("phone"),
        email: val("email"),
        interest: val("interest"),
        message: val("message"),
        company: val("company"),
      };
      btn.disabled = true;
      note.classList.remove("lead__note--error");
      note.textContent = "Sending…";
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return {};
            })
            .then(function (body) {
              if (!res.ok) throw new Error(body.error || "");
              var first = (data.name || "there").split(" ")[0];
              note.textContent =
                "Thanks, " + first + "! Your message is on its way — a confirmation is headed to your inbox, and Daniel will reach out shortly.";
              form.reset();
            });
        })
        .catch(function (err) {
          note.classList.add("lead__note--error");
          note.textContent =
            (err && err.message) || "Something went wrong sending your message. Please call 775-315-5572.";
        })
        .then(function () {
          btn.disabled = false;
        });
    });
  }

  // --- Footer year ---
  var y = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = y;
  });
})();
