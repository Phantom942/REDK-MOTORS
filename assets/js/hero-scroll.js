(function () {
  var hero = document.querySelector(".hero--scroll-cinema");
  var slide = document.querySelector(".home-slide");
  if (!hero) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var target = 0;
  var current = 0;
  var slideTarget = 0;
  var slideCurrent = 0;
  var animating = false;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function smoothstep(value) {
    return value * value * (3 - 2 * value);
  }

  function readTarget() {
    if (reduce.matches) return 0;
    var scrolled = -hero.getBoundingClientRect().top;
    var animTravel = window.innerHeight * (window.innerWidth < 769 ? 0.72 : 0.95);
    return animTravel > 0 ? clamp(scrolled / animTravel, 0, 1) : 0;
  }

  function readSlide() {
    if (reduce.matches || !slide) return 0;
    var vh = window.innerHeight || 1;
    return clamp((vh - slide.getBoundingClientRect().top) / vh, 0, 1);
  }

  function paint() {
    var eased = smoothstep(current);
    var slideEased = smoothstep(slideCurrent);
    hero.style.setProperty("--hero-progress", eased.toFixed(4));
    hero.style.setProperty("--hero-progress-raw", current.toFixed(4));
    hero.style.setProperty("--hero-slide", slideEased.toFixed(4));
    if (slide) slide.style.setProperty("--hero-slide", slideEased.toFixed(4));
  }

  function tick() {
    current += (target - current) * 0.14;
    slideCurrent = slideTarget;
    var heroDone = Math.abs(target - current) < 0.0008;
    var slideDone = true;
    if (heroDone) current = target;
    if (heroDone && slideDone) {
      animating = false;
      paint();
      return;
    }
    paint();
    window.requestAnimationFrame(tick);
  }

  function update() {
    target = readTarget();
    slideTarget = readSlide();
    if (reduce.matches) {
      current = 0;
      slideCurrent = 0;
      animating = false;
      paint();
      return;
    }
    if (!animating) {
      animating = true;
      window.requestAnimationFrame(tick);
    }
  }

  current = readTarget();
  target = current;
  slideCurrent = readSlide();
  slideTarget = slideCurrent;
  paint();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  if (reduce.addEventListener) {
    reduce.addEventListener("change", update);
  }
})();
