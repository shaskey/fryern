(function () {
  "use strict";

  var ICONS = {
    "self-care": '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path class="fill" d="M12 17.2c-2.6-1.7-3.3-3.1-3.3-4.1 0-1 .8-1.7 1.7-1.7.7 0 1.3.4 1.6 1 .3-.6.9-1 1.6-1 .9 0 1.7.7 1.7 1.7 0 1-.7 2.4-3.3 4.1z"/>',
    "pharmacy": '<rect x="8" y="2.5" width="8" height="3.5" rx="1"/><path d="M9 6v2.5H7v11a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-11h-2V6"/><path d="M12 12v5M9.5 14.5h5"/>',
    "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    "stethoscope": '<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M4 3h2M14 3h2"/><path d="M10 14v3.5a4.5 4.5 0 0 0 9 0V13"/><circle cx="19" cy="11" r="2"/>',
    "first-aid": '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M12 11v6M9 14h6"/>',
    "ambulance": '<path d="M2 5.5h12V17H2z"/><path d="M14 9h4l3.5 3.5V17H14"/><path d="M8 8v6M5 11h6"/><circle class="wheel" cx="6.5" cy="18" r="2"/><circle class="wheel" cx="17.5" cy="18" r="2"/>'
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function isExternal(href) {
    return /^https?:/.test(href);
  }

  function link(href, text, cls) {
    var ext = isExternal(href);
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="' + esc(href) + '"' +
      (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(text) +
      (ext ? '<span class="visually-hidden"> (opens in a new tab)</span>' : "") + "</a>";
  }

  function iconSvg(name) {
    return '<svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  }

  function renderFind(s) {
    var f = s.find;
    var html = '<div class="find"><h3>How to find it and get there</h3>';
    if (f.intro) html += '<p class="find-intro">' + esc(f.intro) + "</p>";

    html += '<ul class="find-links">';
    f.items.forEach(function (it) {
      html += "<li>" + link(it.href, it.label, it.kind === "phone" ? "call-link" : "") +
        (it.detail ? '<span class="detail">' + esc(it.detail) + "</span>" : "") + "</li>";
    });
    html += "</ul>";

    (f.sites || []).forEach(function (site) {
      html += '<div class="site"><h4>' + esc(site.name) + "</h4>" +
        "<p>" + esc(site.address) + "</p>" +
        (site.hours ? '<p class="hours"><strong>Opening hours:</strong><br>' + site.hours.map(esc).join("<br>") + "</p>" : "") +
        '<p><a class="call-link" href="tel:' + esc(site.phone.replace(/\s+/g, "")) + '">Tel: ' + esc(site.phone) + "</a></p>" +
        '<p class="site-links">' + link(site.map, "Get directions") +
        (site.source ? ' <span class="sep" aria-hidden="true">|</span> ' + link(site.source, "Source") : "") + "</p></div>";
    });

    if (f.tips && f.tips.length) {
      html += '<ul class="tips">';
      f.tips.forEach(function (t) { html += "<li>" + esc(t) + "</li>"; });
      html += "</ul>";
      if (f.tipsSource) html += '<p class="small">' + link(f.tipsSource, "Source: NHS") + "</p>";
    }

    if (f.more) {
      html += '<p class="find-intro more">' + esc(f.more.intro) + "</p><ul class=\"find-links\">";
      f.more.items.forEach(function (it) {
        html += "<li>" + link(it.href, it.label) + "</li>";
      });
      html += "</ul>";
    }

    if (f.note) html += '<p class="note">' + esc(f.note) + "</p>";
    if (s.id !== "emergency") html += '<p class="note urgent">If someone&rsquo;s life is at risk, call 999.</p>';
    return html + "</div>";
  }

  function renderService(s) {
    var panelId = "panel-" + s.id;
    var btnId = "btn-" + s.id;
    var list = "";
    if (s.list && s.list.length) {
      list = '<p class="list-label">' + esc(s.listLabel) + '</p><ul class="examples">' +
        s.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    }

    return '<section class="service' + (s.featured ? " featured" : "") + '" id="' + s.id + '" data-id="' + s.id + '" style="--c:' + s.colour + ";--t:" + s.text + '">' +
      '<h2 class="service-heading"><button type="button" class="tile" id="' + btnId + '" aria-expanded="false" aria-controls="' + panelId + '">' +
        '<span class="tile-head">' +
          '<span class="icon">' + iconSvg(s.icon) + "</span>" +
          '<span class="tile-title">' +
            (s.badge ? '<span class="badge">' + esc(s.badge) + "</span>" : "") +
            '<span class="name">' + esc(s.name) + "</span>" +
            '<span class="headline">' + esc(s.headline) + "</span>" +
          "</span>" +
        "</span>" +
        '<span class="tile-foot"><span class="summary">' + esc(s.summary) + '</span><span class="cue"><span class="cue-text">See details</span><span class="chev" aria-hidden="true"></span></span></span>' +
      "</button></h2>" +
      '<div class="panel" id="' + panelId + '" role="region" aria-labelledby="' + btnId + '" hidden>' +
        '<div class="poster-body">' +
          list +
          '<p class="advice"><strong>Advice:</strong> ' + esc(s.advice) + "</p>" +
        "</div>" +
        renderFind(s) +
      "</div></section>";
  }

  var container = document.getElementById("services");
  var html = window.SERVICES.map(renderService).join("");
  container.insertAdjacentHTML("beforeend", html);

  var quick = document.getElementById("quick-links");
  quick.innerHTML = window.QUICK_LINKS.map(function (q) { return "<li>" + link(q[1], q[0]) + "</li>"; }).join("");

  function setOpen(section, open) {
    var btn = section.querySelector(".tile");
    var panel = section.querySelector(".panel");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = !open;
    section.classList.toggle("open", open);
    section.querySelector(".cue-text").textContent = open ? "Hide details" : "See details";
  }

  function openOnly(id) {
    var sections = container.querySelectorAll(".service");
    Array.prototype.forEach.call(sections, function (sec) {
      setOpen(sec, sec.getAttribute("data-id") === id);
    });
    if (id) {
      history.replaceState(null, "", "#" + id);
    } else {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }

  container.addEventListener("click", function (e) {
    var btn = e.target.closest(".tile");
    if (!btn) return;
    var section = btn.closest(".service");
    var willOpen = btn.getAttribute("aria-expanded") !== "true";
    openOnly(willOpen ? section.getAttribute("data-id") : null);
    if (willOpen) section.scrollIntoView({ block: "nearest" });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = container.querySelector(".service.open");
    if (!open) return;
    openOnly(null);
    open.querySelector(".tile").focus();
  });

  function applyHash() {
    var id = location.hash.replace("#", "");
    var match = id && container.querySelector('.service[data-id="' + id + '"]');
    if (match) {
      Array.prototype.forEach.call(container.querySelectorAll(".service"), function (sec) {
        setOpen(sec, sec === match);
      });
    }
  }
  window.addEventListener("hashchange", applyHash);
  applyHash();

  document.getElementById("print-btn").addEventListener("click", function () { window.print(); });
})();
