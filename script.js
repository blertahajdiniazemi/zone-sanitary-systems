/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP SANITARY SYSTEMS — page builder
   ---------------------------------------------------------------------
   Builds every section from your data, runs the detail panel and the
   quote form. You should not need to edit this file.
   To change the phone number, text or services, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_SANITARY || {};
  var T = CFG.TEXT || {};
  var services = CFG.services || [];
  var DISPLAY_PHONE = CFG.DISPLAY_PHONE || "";
  var CALL_PHONE = CFG.CALL_PHONE || "";
  var WHATSAPP = CFG.WHATSAPP || "";
  var EMAIL = CFG.EMAIL || "";

  var lastFocused = null;

  /* ===================================================================
     Icons. Drawn as schematic linework rather than mascots — a valve
     is a valve, a manifold is a manifold. Add one by dropping another
     entry in here and naming it from content.js.
     =================================================================== */
  var ICONS = {
    sanitare:    '<path d="M4 12h16v1a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M12 12V7a3 3 0 0 1 3-3h1.5"/><path d="M10 18v2M14 18v2"/>',
    hidraulike:  '<path d="M3 7h18"/><path d="M7 7v10M12 7v10M17 7v10"/><circle cx="7" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="17" cy="12" r="1.5"/>',
    ujesjelles:  '<path d="M2 12h5M17 12h5"/><circle cx="12" cy="12" r="5"/><path d="M12 9.4V12l2 1.4"/>',
    kanalizim:   '<path d="M3 6h18l-6 7v4.5a3 3 0 0 1-6 0V13z"/><path d="M9.5 19.5l2.5 2.5 2.5-2.5"/>',
    tubacione:   '<path d="M2 8h6M13 8h9"/><rect x="8" y="5.4" width="5" height="5.2" rx="1.2"/><path d="M2 16h5M12 16h10"/><rect x="7" y="13.4" width="5" height="5.2" rx="1.2"/>',
    wc:          '<path d="M7.5 3h9v4.5h-9z"/><path d="M6 7.5h12v2.6a5.6 5.6 0 0 1-5.6 5.6H10l-1.4 4.3"/><path d="M7 20h6"/>',
    dush:        '<path d="M6.5 6.5h11l-2 3.2h-7z"/><path d="M12 6.5V3"/><path d="M9 13v3.5M12 13v5M15 13v3.5"/>',
    bojler:      '<rect x="6" y="3" width="12" height="15" rx="3"/><path d="M6 9h12"/><path d="M9.5 13h5"/><path d="M9 18v3M15 18v3"/>',
    riparim:     '<path d="M2 12h6.5M15.5 12H22"/><rect x="8.5" y="8.5" width="7" height="7" rx="2"/><path d="M12 9.6v4.8"/>',
    rrjedhje:    '<path d="M3 18h18"/><circle cx="10.5" cy="9.5" r="4.8"/><path d="M14 13l4 4"/>',
    mirembajtje: '<circle cx="12" cy="12" r="8.2"/><path d="M12 12l3.6-3"/><path d="M12 3.8v1.6M20.2 12h-1.6M3.8 12h1.6M12 20.2v-1.6"/>',
    renovim:     '<path d="M2.5 8.5h5M2.5 15.5h5"/><path d="M10 12h4"/><path d="M12.4 10.2l1.8 1.8-1.8 1.8"/><path d="M16.5 8.5H22M16.5 12H22M16.5 15.5H22"/>'
  };

  function icon(name) {
    var body = ICONS[name] || ICONS.tubacione;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }

  function use(id) {
    return '<svg class="btn__icon" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  /* Placeholder used when a service image is missing, so a wrong
     filename shows a drawn panel instead of a broken image icon. */
  var PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
        '<rect width="640" height="360" fill="#0C1B1E"/>' +
        '<g stroke="#27BFC4" stroke-width="1.4" fill="none" opacity="0.5">' +
          '<path d="M120 140h180v80H120z"/><path d="M300 180h220"/>' +
          '<path d="M170 220v60M250 220v60"/>' +
        "</g>" +
        '<text x="320" y="320" font-family="monospace" font-size="13" fill="#78DDE0" ' +
          'text-anchor="middle" opacity="0.55">' + (T.shtoFoto || "SHTO FOTO") + "</text>" +
      "</svg>"
    );

  function attachImage(img, src) {
    img.src = src || PLACEHOLDER;
    img.onerror = function () {
      this.onerror = null;
      this.src = PLACEHOLDER;
    };
  }

  /* ===================================================================
     Contact details — written into every place they appear
     =================================================================== */
  function fillContacts() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }

    setText("topbarPhone", DISPLAY_PHONE);
    setText("repairPhone", DISPLAY_PHONE);
    setText("quotePhone", DISPLAY_PHONE);
    setText("formPhone", DISPLAY_PHONE);
    setText("quoteCoverage", CFG.COVERAGE || "—");
    setText("quoteHours", CFG.ORAR || "—");
    setText("hero-coverage", CFG.COVERAGE || "—");
    setText("footerCoverage", CFG.COVERAGE || "—");

    var footerPhone = document.querySelector("#footerPhone span");
    if (footerPhone) footerPhone.textContent = DISPLAY_PHONE;

    ["quoteEmail", "footerEmail"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.textContent = EMAIL;
        el.setAttribute("href", "mailto:" + EMAIL);
      }
    });
  }

  /* ===================================================================
     Service cards
     =================================================================== */
  function buildServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid) return;

    services.forEach(function (item, index) {
      var card = document.createElement("button");
      card.className = "card surface";
      card.type = "button";
      card.setAttribute("data-delay", String(index % 3));
      card.setAttribute("aria-label", (T.detajetPer || "Shiko detajet për") + " " + item.title);

      card.innerHTML =
        '<span class="card__top">' +
          '<span class="card__icon">' + icon(item.icon) + "</span>" +
          '<span class="card__kicker">' + esc(item.kicker || "") + "</span>" +
        "</span>" +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__summary">' + esc(item.summary) + "</p>" +
        '<span class="card__more">' + esc(T.ctaDetajet || "Shiko detajet") +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
          'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M4 12h15M13 6l6 6-6 6"/></svg>' +
        "</span>";

      card.addEventListener("click", function () {
        lastFocused = card;
        openDetail(index);
      });

      grid.appendChild(card);
    });
  }

  /* ===================================================================
     Process rails — supply-to-drain, new builds, renovation
     =================================================================== */
  function buildRail(targetId, data) {
    var rail = document.getElementById(targetId);
    if (!rail || !data) return;

    data.forEach(function (item, index) {
      var node = document.createElement("article");
      node.className = "node surface";
      node.setAttribute("data-delay", String(index % 3));
      node.innerHTML =
        '<p class="node__code">' + esc(item.code) + "</p>" +
        '<h3 class="node__title">' + esc(item.title) + "</h3>" +
        '<p class="node__note">' + esc(item.note) + "</p>";
      rail.appendChild(node);
    });
  }

  function buildIssues() {
    var list = document.getElementById("issuesList");
    if (!list) return;
    (CFG.repairIssues || []).forEach(function (text) {
      var li = document.createElement("li");
      li.className = "issue";
      li.textContent = text;
      list.appendChild(li);
    });
  }

  function buildTiles(targetId, data) {
    var wrap = document.getElementById(targetId);
    if (!wrap || !data) return;
    data.forEach(function (item, index) {
      var tile = document.createElement("div");
      tile.className = "tile surface";
      tile.setAttribute("data-delay", String(index % 4));
      tile.innerHTML =
        '<h3 class="tile__title">' + esc(item.title) + "</h3>" +
        '<p class="tile__note">' + esc(item.note) + "</p>";
      wrap.appendChild(tile);
    });
  }

  function buildSteps() {
    var list = document.getElementById("stepsList");
    if (!list) return;
    (CFG.steps || []).forEach(function (item, index) {
      var li = document.createElement("li");
      li.className = "step surface";
      li.setAttribute("data-delay", String(index % 3));
      li.innerHTML =
        '<span class="step__num" aria-hidden="true"></span>' +
        "<div>" +
          '<h3 class="step__title">' + esc(item.title) + "</h3>" +
          '<p class="step__note">' + esc(item.note) + "</p>" +
        "</div>";
      list.appendChild(li);
    });
  }

  function buildFooterServices() {
    var list = document.getElementById("footerServices");
    if (!list) return;
    services.slice(0, 7).forEach(function (item, index) {
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#sherbimet";
      link.textContent = item.title;
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openDetail(index);
      });
      li.appendChild(link);
      list.appendChild(li);
    });
  }

  /* ===================================================================
     Detail panel
     =================================================================== */
  function listBlock(heading, items, modifier) {
    if (!items || !items.length) return "";
    var html = '<div><p class="detail__subhead">' + esc(heading) + "</p>" +
      '<ul class="detail__list ' + (modifier || "") + '">';
    for (var i = 0; i < items.length; i++) html += "<li>" + esc(items[i]) + "</li>";
    return html + "</ul></div>";
  }

  function openDetail(index) {
    var item = services[index];
    if (!item) return;

    var panel = document.getElementById("detail");
    var body = document.getElementById("detailBody");

    var note = item.note
      ? '<p class="detail__note">' + esc(item.note) + "</p>"
      : "";

    body.innerHTML =
      '<figure class="detail__figure">' +
        '<img class="detail__photo" alt="' + esc(item.title) + '">' +
      "</figure>" +
      '<div class="detail__body">' +
        '<span class="detail__kicker">' + esc(item.kicker || "") + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.headline || item.title) + "</h2>" +
        '<p class="detail__intro">' + esc(item.intro || item.summary) + "</p>" +
        '<div class="detail__cols">' +
          listBlock(T.cfarePerfshin || "Çfarë përfshin", item.scope) +
          listBlock(T.praktikisht || "Çfarë do të thotë kjo për ju", item.outcome, "detail__list--outcome") +
        "</div>" +
        note +
        '<div class="detail__actions">' +
          '<button class="btn btn--primary" type="button" data-quote="' + esc(item.title) + '">' +
            '<span class="btn__sweep"></span>' + esc(T.ctaOferte || "Kërko ofertë") +
          "</button>" +
          '<a class="btn btn--quiet" href="tel:' + esc(CALL_PHONE) + '">' +
            use("i-phone") + esc(T.telefono || "Telefono") + " " + esc(DISPLAY_PHONE) +
          "</a>" +
        "</div>" +
      "</div>";

    attachImage(body.querySelector(".detail__photo"), item.image);

    var quoteBtn = body.querySelector("[data-quote]");
    if (quoteBtn) {
      quoteBtn.addEventListener("click", function () {
        closeDetail();
        preselectService(item.title);
        document.getElementById("kontakt").scrollIntoView({ behavior: "smooth" });
      });
    }

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = document.getElementById("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = document.getElementById("detail");
    if (!panel) return;
    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* ===================================================================
     Quote form
     ---------------------------------------------------------------
     There is no server behind this site, so the form does not pretend
     to submit. It assembles the request and hands it to WhatsApp or
     email, where the visitor can see exactly what is being sent.
     =================================================================== */
  var requestType = "oferte";

  function setRequestType(type) {
    requestType = type === "servis" ? "servis" : "oferte";
    var a = document.getElementById("reqOferte");
    var b = document.getElementById("reqServis");
    if (a) a.setAttribute("aria-pressed", String(requestType === "oferte"));
    if (b) b.setAttribute("aria-pressed", String(requestType === "servis"));
  }

  function buildForm() {
    var chips = document.getElementById("serviceChips");
    if (chips) {
      (CFG.quoteOptions || []).forEach(function (label) {
        var chip = document.createElement("button");
        chip.className = "chip";
        chip.type = "button";
        chip.textContent = label;
        chip.setAttribute("aria-pressed", "false");
        chip.addEventListener("click", function () {
          var on = chip.getAttribute("aria-pressed") === "true";
          chip.setAttribute("aria-pressed", String(!on));
          hideError("errServices");
        });
        chips.appendChild(chip);
      });
    }

    var select = document.getElementById("fBuilding");
    if (select) {
      (CFG.buildingTypes || []).forEach(function (label) {
        var option = document.createElement("option");
        option.value = label;
        option.textContent = label;
        select.appendChild(option);
      });
    }

    var a = document.getElementById("reqOferte");
    var b = document.getElementById("reqServis");
    if (a) a.addEventListener("click", function () { setRequestType("oferte"); });
    if (b) b.addEventListener("click", function () { setRequestType("servis"); });

    // Any CTA carrying data-request sets the form up before scrolling to it
    var jumps = document.querySelectorAll("[data-request]");
    for (var i = 0; i < jumps.length; i++) {
      if (jumps[i].tagName !== "A") continue;
      jumps[i].addEventListener("click", function () {
        setRequestType(this.getAttribute("data-request"));
      });
    }

    var wa = document.getElementById("sendWhatsapp");
    var em = document.getElementById("sendEmail");
    if (wa) wa.addEventListener("click", function () { send("whatsapp"); });
    if (em) em.addEventListener("click", function () { send("email"); });
  }

  /* Ticks a chip from the detail panel, so "Kërko ofertë" on a service
     arrives at the form with that service already selected. */
  function preselectService(title) {
    var chips = document.querySelectorAll("#serviceChips .chip");
    var target = String(title).toLowerCase();
    /* ZONE GROUP i18n: an identical label wins first, then a label contained
       in the title, then the original first-word match (same in SQ and EN). */
    for (var x = 0; x < chips.length; x++) {
      if (chips[x].textContent.toLowerCase() === target) {
        chips[x].setAttribute("aria-pressed", "true");
        return;
      }
    }
    for (var y = 0; y < chips.length; y++) {
      if (target.indexOf(chips[y].textContent.toLowerCase()) !== -1) {
        chips[y].setAttribute("aria-pressed", "true");
        return;
      }
    }
    for (var i = 0; i < chips.length; i++) {
      var label = chips[i].textContent.toLowerCase();
      var first = label.split(" ")[0];
      if (target.indexOf(first) !== -1) {
        chips[i].setAttribute("aria-pressed", "true");
        return;
      }
    }
  }

  function selectedServices() {
    var out = [];
    var chips = document.querySelectorAll('#serviceChips .chip[aria-pressed="true"]');
    for (var i = 0; i < chips.length; i++) out.push(chips[i].textContent);
    return out;
  }

  function showError(id, input) {
    var el = document.getElementById(id);
    if (el) el.classList.add("is-shown");
    if (input) input.classList.add("is-bad");
  }

  function hideError(id, input) {
    var el = document.getElementById(id);
    if (el) el.classList.remove("is-shown");
    if (input) input.classList.remove("is-bad");
  }

  function validate() {
    var name = document.getElementById("fName");
    var phone = document.getElementById("fPhone");
    var message = document.getElementById("fMessage");
    var chosen = selectedServices();
    var firstBad = null;

    hideError("errName", name);
    hideError("errPhone", phone);
    hideError("errMessage", message);
    hideError("errServices");

    if (!chosen.length) {
      showError("errServices");
      firstBad = document.getElementById("serviceChips");
    }
    if (!name.value.trim()) {
      showError("errName", name);
      firstBad = firstBad || name;
    }
    // Loose on purpose: people write numbers in a dozen different ways.
    if (phone.value.replace(/[^0-9]/g, "").length < 6) {
      showError("errPhone", phone);
      firstBad = firstBad || phone;
    }
    if (message.value.trim().length < 5) {
      showError("errMessage", message);
      firstBad = firstBad || message;
    }

    if (firstBad) {
      firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      if (firstBad.focus) firstBad.focus({ preventScroll: true });
      return null;
    }

    return {
      name: name.value.trim(),
      phone: phone.value.trim(),
      place: document.getElementById("fPlace").value.trim(),
      building: document.getElementById("fBuilding").value,
      message: message.value.trim(),
      servicesChosen: chosen
    };
  }

  function compose(data) {
    var heading = requestType === "servis"
      ? zgT("Kërkesë për servis — Zone Sanitary Systems")
      : zgT("Kërkesë për ofertë — Zone Sanitary Systems");

    var lines = [
      heading,
      "",
      zgT("Emri: ") + data.name,
      zgT("Telefoni: ") + data.phone
    ];

    if (data.place) lines.push(zgT("Vendi: ") + data.place);
    if (data.building) lines.push(zgT("Objekti: ") + data.building);

    lines.push(zgT("Shërbimet: ") + data.servicesChosen.join(", "));
    lines.push("");
    lines.push(zgT("Përshkrimi:"));
    lines.push(data.message);

    return { subject: heading, body: lines.join("\n") };
  }

  function send(channel) {
    var data = validate();
    if (!data) return;

    var msg = compose(data);

    if (channel === "whatsapp") {
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg.body), "_blank");
    } else {
      window.location.href =
        "mailto:" + EMAIL +
        "?subject=" + encodeURIComponent(msg.subject) +
        "&body=" + encodeURIComponent(msg.body);
    }
  }

  /* ===================================================================
     Mobile drawer
     =================================================================== */
  function initDrawer() {
    var burger = document.getElementById("burger");
    var drawer = document.getElementById("drawer");
    if (!burger || !drawer) return;

    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Mbyll menynë" : "Hap menynë");
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.tagName !== "A") return;
      drawer.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillContacts();
    buildServices();
    buildRail("systemRail", CFG.systemFlow);
    buildRail("newBuildRail", CFG.newBuild);
    buildRail("renovationRail", CFG.renovationFlow);
    buildIssues();
    buildTiles("buildingTiles", CFG.buildings);
    buildTiles("reasonTiles", CFG.reasons);
    buildSteps();
    buildFooterServices();
    buildForm();
    initDetail();
    initDrawer();

    if (window.ZoneFlow && window.ZoneFlow.observe) window.ZoneFlow.observe();
  });
})();
