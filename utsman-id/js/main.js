(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var WA = "6281315566687";
  var MSG = {
    perusahaan: "Halo Utsman, saya dari perusahaan dan ingin menjadwalkan audit alur kerja. Pekerjaan yang paling menyita waktu di tim kami: ",
    organisasi: "Halo Utsman, saya pengurus organisasi dan ingin diskusi kebutuhan tim. Pekerjaan yang paling menyita waktu di organisasi kami: ",
    pribadi: "Halo Utsman, saya ingin akses awal untuk penggunaan pribadi. Pekerjaan yang ingin saya bereskan: "
  };

  // Event tracking per segmen: diteruskan ke dataLayer kalau ada (GTM/GA4), dan ke plausible kalau dipasang.
  function track(name, seg) {
    var data = { event: "cta_click", cta: name, segment: seg || "umum" };
    if (window.dataLayer && window.dataLayer.push) window.dataLayer.push(data);
    if (typeof window.plausible === "function") window.plausible("CTA", { props: { cta: name, segment: data.segment } });
  }

  // Tautan WhatsApp dengan pesan terisi per segmen
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var seg = a.getAttribute("data-wa");
    a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(MSG[seg] || "");
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll("[data-track]").forEach(function (el) {
    el.addEventListener("click", function () {
      track(el.getAttribute("data-track"), el.getAttribute("data-wa") || el.getAttribute("data-seg"));
    });
  });

  // Nav: garis bawah setelah digulir
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Map arsip: tab jalur
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".ftab"));
  function select(seg, focus) {
    var layer = 1;
    tabs.forEach(function (t) {
      t.setAttribute("data-layer", t.getAttribute("data-seg") === seg ? "0" : String(layer++));
    });
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-seg") === seg;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (on) {
        if (panel.hidden) {
          panel.hidden = false;
          panel.classList.remove("is-entering");
          void panel.offsetWidth;
          panel.classList.add("is-entering");
        }
      } else {
        panel.hidden = true;
      }
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t.getAttribute("data-seg")); track("map_tab", t.getAttribute("data-seg")); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = null;
      if (k === "ArrowRight") n = (i + 1) % tabs.length;
      else if (k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (k === "Home") n = 0;
      else if (k === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); select(tabs[n].getAttribute("data-seg"), true); }
    });
  });

  tabs.forEach(function (t) {
    if (t.getAttribute("aria-selected") === "true") { var l = 1; tabs.forEach(function (u) { u.setAttribute("data-layer", u === t ? "0" : String(l++)); }); }
  });

  // Tombol setujui: cap berubah, langkah selesai
  document.querySelectorAll("[data-approve]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var map = btn.closest(".map");
      var stamp = map.querySelector("[data-stamp]");
      var now = map.querySelector(".steps .is-now");
      var d = new Date();
      var hh = String(d.getHours()).padStart(2, "0") + "." + String(d.getMinutes()).padStart(2, "0");
      stamp.textContent = "Disetujui " + hh;
      stamp.classList.add("is-ok");
      if (now) { now.classList.remove("is-now"); now.classList.add("is-done"); now.textContent = "Disetujui oleh Anda"; }
      btn.disabled = true;
      btn.textContent = "Selesai, tercatat";
      track("map_setujui", map.getAttribute("data-seg"));
    });
  });

  // Tautan nav/jalur: sorot kartu jalur yang dipilih
  document.querySelectorAll('a[href="#jalur"][data-seg]').forEach(function (a) {
    a.addEventListener("click", function () {
      var seg = a.getAttribute("data-seg");
      document.querySelectorAll(".lane").forEach(function (l) {
        l.classList.toggle("is-focus", l.getAttribute("data-seg") === seg);
      });
    });
  });
})();
