/* Phi's Touch Unisex Saloon — site interactions */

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
      var service = form.service.value;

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

      status.className = "form-status ok";
      status.textContent =
        "Thank you, " + name.split(" ")[0] + "! Your request for " + service +
        " on " + date + " has been received. We'll confirm shortly by phone or WhatsApp.";

      form.reset();
    });
  }
})();
