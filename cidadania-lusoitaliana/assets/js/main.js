/* ============================================================
   Cidadania Lusoitaliana — interações da página
   - Menu mobile (hambúrguer)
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
      menu.classList.toggle("open");
      burger.classList.toggle("active");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("open");
      });
    });
  }

  // ---------- FAQ acordeão ----------
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      const item = q.parentElement;
      const answer = item.querySelector(".faq-a");
      const isOpen = item.classList.contains("open");

      // fecha todos
      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("open");
        i.querySelector(".faq-a").style.maxHeight = null;
      });

      // abre o clicado (se estava fechado)
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // ---------- Reveal ao rolar ----------
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    // fallback: mostra tudo
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();
