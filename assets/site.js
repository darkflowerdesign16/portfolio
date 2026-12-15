// Small progressive enhancements: top bar border on scroll, reveal-on-scroll,
// and a hover tooltip for the dashboard mock-up. The site works without JS.
(() => {
  const bar = document.querySelector(".topbar");
  if (bar) {
    const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  const tipTargets = document.querySelectorAll("[data-tip]");
  if (tipTargets.length) {
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.setAttribute("role", "presentation");
    document.body.appendChild(tip);

    const show = (el, x, y) => {
      tip.innerHTML = el.getAttribute("data-tip");
      tip.style.left = x + "px";
      tip.style.top = y + "px";
      tip.classList.add("is-on");
    };
    const hide = () => tip.classList.remove("is-on");

    tipTargets.forEach((el) => {
      el.addEventListener("mousemove", (e) => show(el, e.clientX, e.clientY));
      el.addEventListener("mouseleave", hide);
      el.addEventListener("focus", () => {
        const r = el.getBoundingClientRect();
        show(el, r.left + r.width / 2, r.top);
      });
      el.addEventListener("blur", hide);
    });
    window.addEventListener("scroll", hide, { passive: true });
  }
})();
