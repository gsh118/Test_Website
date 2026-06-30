/* =====================================================================
   HANSEONG E&C — interactions
   - sticky nav background on scroll
   - mobile menu toggle
   - scroll-reveal (IntersectionObserver)
   - stat count-up
   All effects respect prefers-reduced-motion.
   ===================================================================== */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky nav ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Background video (desktop + motion only) ---------- */
  // 모바일/reduced-motion에서는 영상을 아예 받지 않고 poster만 노출 → 대역폭·CLS 절감.
  var bgVideos = document.querySelectorAll("video[data-video-src]");
  var allowVideo = !prefersReduced && window.matchMedia("(min-width: 861px)").matches;

  if (allowVideo) {
    var loadVideo = function (v) {
      if (v.dataset.loaded) return;
      v.dataset.loaded = "1";
      var source = document.createElement("source");
      source.src = v.getAttribute("data-video-src");
      source.type = "video/mp4";
      v.appendChild(source);
      v.load();
      var played = v.play();
      // 자동재생이 차단되면 poster가 그대로 유지됨
      if (played && played.catch) played.catch(function () {});
    };

    if ("IntersectionObserver" in window) {
      var vidIO = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              loadVideo(entry.target);
              vidIO.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "200px 0px" }
      );
      bgVideos.forEach(function (v) { vidIO.observe(v); });
    } else {
      bgVideos.forEach(loadVideo);
    }
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");

  function closeMenu() {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
  }
  function openMenu() {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "메뉴 닫기");
    var first = menu.querySelector("a");
    if (first) first.focus();
  }
  toggle.addEventListener("click", function () {
    if (menu.hidden) openMenu();
    else closeMenu();
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) {
      closeMenu();
      toggle.focus();
    }
  });
  // 메뉴가 열려 있는 동안 Tab 포커스를 메뉴 안으로 가둠 (Esc로 닫고 토글로 복귀)
  menu.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || menu.hidden) return;
    var links = menu.querySelectorAll("a");
    if (!links.length) return;
    var first = links[0];
    var last = links[links.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Stat count-up ---------- */
  var counters = document.querySelectorAll(".count");

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (prefersReduced) { el.textContent = target.toLocaleString("ko-KR"); return; }

    var duration = 1600;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      // ease-out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("ko-KR");
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(function (el) {
      el.textContent = (parseInt(el.getAttribute("data-count"), 10) || 0).toLocaleString("ko-KR");
    });
  } else {
    var countIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- Contact form (frontend demo — 실제 전송 없음) ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var status = document.getElementById("formStatus");

    var setError = function (errId, show) {
      var el = document.getElementById(errId);
      if (el) el.hidden = !show;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var ok = true;
      var firstInvalid = null;
      var check = function (field, errId, valid) {
        setError(errId, !valid);
        field.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid) { ok = false; if (!firstInvalid) firstInvalid = field; }
      };

      check(form.elements.name, "cf-name-err", form.elements.name.value.trim() !== "");
      check(form.elements.contact, "cf-contact-err", form.elements.contact.value.trim() !== "");
      check(form.elements.message, "cf-msg-err", form.elements.message.value.trim() !== "");

      if (!ok) {
        status.textContent = "입력값을 확인해 주세요.";
        status.className = "form-status is-error";
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      status.textContent =
        "문의가 접수되었습니다. 영업일 기준 1일 내 연락드리겠습니다. (데모 — 실제 전송되지 않습니다)";
      status.className = "form-status is-ok";
      form.reset();
    });
  }

  /* ---------- Footer year (auto) ---------- */
  // keeps copyright current without manual edits
  var copy = document.querySelector(".footer__copy");
  if (copy) {
    var year = new Date().getFullYear();
    copy.innerHTML = copy.innerHTML.replace("2026", String(year));
  }
})();
