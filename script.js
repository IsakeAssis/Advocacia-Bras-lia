// =========================================================
// ALMEIDA & TORRES — interações discretas
// =========================================================
(function(){
  "use strict";

  // ---- Header state on scroll ----
  var header = document.querySelector(".site-header");
  var lastY = window.scrollY;
  function onScroll(){
    var y = window.scrollY;
    if(header){
      if(y > 12){ header.classList.add("scrolled"); }
      else{ header.classList.remove("scrolled"); }
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---- Mobile menu ----
  var toggle = document.getElementById("menuToggle");
  var mobileNav = document.getElementById("mobileNav");
  if(toggle && mobileNav){
    toggle.addEventListener("click", function(){
      var open = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){
        mobileNav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---- Scroll reveal ----
  var revealEls = document.querySelectorAll(".reveal");
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function(el, i){
      el.style.transitionDelay = (Math.min(i % 6, 6) * 60) + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function(el){ el.classList.add("is-visible"); });
  }

  // ---- Contact form (static demo — no backend wired) ----
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      note.textContent = "Mensagem recebida. Retornaremos em até um dia útil.";
      form.reset();
    });
  }
})();
