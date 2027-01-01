/* LivingLifeHereNow — Vanilla JavaScript (zero dependencies, zero build step) */

(function () {
  "use strict";

  // 1. Mobile navigation toggle
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Copy contact email helper
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email") || "lifelivingherenow@gmail.com";
      var labelEl = btn.querySelector("[data-copy-label]") || btn;
      var originalText = labelEl.textContent;

      function markCopied() {
        labelEl.textContent = "Email copied";
        setTimeout(function () {
          labelEl.textContent = originalText;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied).catch(function () {
          fallbackCopy(email);
          markCopied();
        });
      } else {
        fallbackCopy(email);
        markCopied();
      }
    });
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      // Ignore if clipboard blocked
    }
    document.body.removeChild(area);
  }

  // 3. FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".faq-item");
      if (!item) return;
      var isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 4. FAQ Category Filter
  var filterBtns = document.querySelectorAll("[data-faq-filter]");
  var faqItems = document.querySelectorAll(".faq-item[data-faq-category]");
  if (filterBtns.length > 0 && faqItems.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-faq-filter") || "All";
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        faqItems.forEach(function (item) {
          var itemCat = item.getAttribute("data-faq-category") || "";
          var show = category === "All" || itemCat === category;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  // 5. Privacy Policy Switcher with URL hash support
  // Allows direct links like:
  //   privacy.html#livelifelock
  //   privacy.html#minimalist-browser
  //   privacy.html#contacts-manager
  var policyBtns = document.querySelectorAll("[data-policy-tab]");
  var policyDocs = document.querySelectorAll("[data-policy-doc]");

  function activatePolicy(policyId, updateHash) {
    var found = false;
    policyDocs.forEach(function (doc) {
      var match = doc.getAttribute("data-policy-doc") === policyId;
      doc.classList.toggle("is-active", match);
      if (match) found = true;
    });
    if (!found && policyDocs.length > 0) {
      policyId = policyDocs[0].getAttribute("data-policy-doc") || "";
      policyDocs[0].classList.add("is-active");
    }
    policyBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-policy-tab") === policyId;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (updateHash && policyId && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", "#" + policyId);
    }
  }

  if (policyBtns.length > 0 && policyDocs.length > 0) {
    policyBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-policy-tab") || "";
        activatePolicy(target, true);
      });
    });

    function syncFromHash() {
      var hashId = (window.location.hash || "").replace(/^#/, "").trim();
      if (hashId) {
        activatePolicy(hashId, false);
      } else {
        var initialId = policyDocs[0].getAttribute("data-policy-doc") || "";
        activatePolicy(initialId, false);
      }
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
  }

  // 6. Image error fallback (Zero-broken-image safeguard)
  document.querySelectorAll("img[data-fallback-title]").forEach(function (img) {
    img.addEventListener("error", function () {
      var title = img.getAttribute("data-fallback-title") || "LivingLifeHereNow";
      var box = document.createElement("div");
      box.className = "media-fallback";
      box.textContent = title;
      if (img.parentNode) {
        img.parentNode.replaceChild(box, img);
      }
    });
  });

  // 7. Click-to-play YouTube embed (privacy-enhanced youtube-nocookie.com)
  function extractYoutubeId(rawValue) {
    var val = (rawValue || "").trim();
    if (!val) return "";
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(val)) return val;
    try {
      var parsed = new URL(val);
      var host = parsed.hostname.replace(/^www\./, "").toLowerCase();
      if (host === "youtu.be") {
        var shortId = parsed.pathname.replace(/^\//, "").split("/")[0];
        return /^[a-zA-Z0-9_-]{6,20}$/.test(shortId) ? shortId : "";
      }
      if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
        var v = parsed.searchParams.get("v");
        if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) return v;
        var match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{6,20})/);
        if (match) return match[1];
      }
    } catch (e) {
      return "";
    }
    return "";
  }

  document.querySelectorAll(".video-embed-slot").forEach(function (slot) {
    var playBtn = slot.querySelector("[data-video-play]");
    var statusNote = slot.querySelector("[data-video-status]");
    if (!playBtn) return;

    playBtn.addEventListener("click", function () {
      var rawId = slot.getAttribute("data-youtube-id") || "";
      var videoId = extractYoutubeId(rawId);

      if (!videoId) {
        if (statusNote) {
          statusNote.hidden = !statusNote.hidden;
        }
        return;
      }

      var title = slot.getAttribute("data-video-title") || "Setup walkthrough video";
      var iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(videoId) +
        "?autoplay=1&rel=0";
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;

      slot.innerHTML = "";
      slot.appendChild(iframe);
    });
  });
})();
