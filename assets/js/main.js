/* ============================================================
   Cidadania Lusoitaliana — interações da página
   - Menu mobile (hambúrguer)
   - Sombra do header ao rolar
   - Contadores animados (estatísticas)
   - FAQ em acordeão
   - Reveal de elementos ao rolar a página
   ============================================================ */
(function () {
  "use strict";

  // ---------- Menu mobile ----------
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      const open = menu.classList.toggle("open");
      burger.classList.toggle("active");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Sombra do header ao rolar ----------
  const nav = document.getElementById("nav");
  if (nav) {
    const onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Contadores animados ----------
  function animateCount(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const prefix = el.getAttribute("data-prefix") || "";
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1600;
    const start = performance.now();
    function frame(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const val = Math.round(target * eased);
      el.textContent = prefix + val.toLocaleString("pt-BR") + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if ("IntersectionObserver" in window) {
      const cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cio.observe(c); });
    } else {
      counters.forEach(animateCount);
    }
  }

  // ---------- Carrossel de depoimentos ----------
  const track = document.getElementById("testiTrack");
  const cPrev = document.getElementById("testiPrev");
  const cNext = document.getElementById("testiNext");
  const cDots = document.getElementById("testiDots");
  if (track && cPrev && cNext) {
    const cards = Array.prototype.slice.call(track.children);
    const stepSize = function () {
      return cards.length > 1 ? (cards[1].offsetLeft - cards[0].offsetLeft) : track.clientWidth;
    };
    // dots (um por depoimento)
    if (cDots) {
      cards.forEach(function (c, i) {
        const b = document.createElement("button");
        b.setAttribute("aria-label", "Ir para o depoimento " + (i + 1));
        b.addEventListener("click", function () {
          track.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: "smooth" });
        });
        cDots.appendChild(b);
      });
    }
    const dots = cDots ? Array.prototype.slice.call(cDots.children) : [];
    const update = function () {
      const idx = Math.round(track.scrollLeft / stepSize());
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
      const maxScroll = track.scrollWidth - track.clientWidth - 2;
      cPrev.disabled = track.scrollLeft <= 2;
      cNext.disabled = track.scrollLeft >= maxScroll;
    };
    cPrev.addEventListener("click", function () { track.scrollBy({ left: -stepSize(), behavior: "smooth" }); });
    cNext.addEventListener("click", function () { track.scrollBy({ left: stepSize(), behavior: "smooth" }); });
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // ---------- FAQ acordeão ----------
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      const item = q.parentElement;
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("open");
        i.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // ---------- Reveal ao rolar ----------
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
})();
