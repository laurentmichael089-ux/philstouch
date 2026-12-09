/* phil's Touch Unisex Saloon — site interactions */

/* ============================================================
   Owner's WhatsApp number — country code, digits only.
   ============================================================ */
var WHATSAPP_NUMBER = "265881827335";

(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".photo img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("is-missing");
    });
  });

  var zoomables = document.querySelectorAll(".tile img, .look img");

  if (zoomables.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Photo preview");
    box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt="" />';
    document.body.appendChild(box);

    var boxImg = box.querySelector("img");

    function close() {
      box.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    zoomables.forEach(function (img) {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt || "";
        box.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    });

    box.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  var chips = document.querySelectorAll(".chip");
  var tiles = document.querySelectorAll(".tile");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-on"); });
      chip.classList.add("is-on");

      var filter = chip.getAttribute("data-filter");
      tiles.forEach(function (tile) {
        var match = filter === "all" || tile.getAttribute("data-cat") === filter;
        tile.classList.toggle("is-hidden", !match);
      });
    });
  });

  var form = document.getElementById("booking-form");
  var status = document.getElementById("form-status");

  if (form) {
    var dateInput = document.getElementById("date");
    if (dateInput) {
      var today = new Date();
      var iso = today.toISOString().split("T")[0];
      dateInput.setAttribute("min", iso);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var date = form.date.value;
      var time = form.time ? form.time.value : "";
      var service = form.service.value;
      var notes = form.notes ? form.notes.value.trim() : "";

      if (!name || !phone || !date || !service) {
        status.className = "form-status err";
        status.textContent = "Please fill in your name, phone number, date and service.";
        return;
      }

      if (phone.replace(/\D/g, "").length < 7) {
        status.className = "form-status err";
        status.textContent = "That phone number looks too short — please check it.";
        return;
      }

      var lines = [
        "Hello Phil's Touch! I'd like to book an appointment.",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "Service: " + service,
        "Date: " + date
      ];
      if (time) lines.push("Time: " + time);
      if (notes) lines.push("Notes: " + notes);

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

      var win = window.open(url, "_blank");

      if (!win) {
        status.className = "form-status ok";
        status.innerHTML = 'Your browser blocked the pop-up. <a href="' + url +
          '" target="_blank" rel="noopener"><strong>Tap here to send your booking on WhatsApp</strong></a>.';
        return;
      }

      status.className = "form-status ok";
      status.textContent =
        "Thanks " + name.split(" ")[0] +
        "! WhatsApp is opening with your booking details — just press send and we'll confirm.";
    });
  }
})();
