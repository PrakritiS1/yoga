// =========================================================
// YOGASTHA YOGA STUDIO — MASTER SCRIPT
// =========================================================
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hide'), 350);
  });
  setTimeout(() => preloader && preloader.classList.add('hide'), 1800);

  /* ---------- Dark mode ---------- */
  const root = document.documentElement;
  const themeBtns = document.querySelectorAll('.theme-toggle');
  const saved = localStorage.getItem('yogastha-theme');
  if (saved) root.setAttribute('data-theme', saved);
  function paintToggle() {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeBtns.forEach(b => b.innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>');
  }
  paintToggle();
  themeBtns.forEach(btn => btn.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('yogastha-theme', isDark ? 'light' : 'dark');
    paintToggle();
  }));

  /* ---------- Navbar scroll + mobile toggle ---------- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    const btt = document.querySelector('.back-to-top');
    if (btt) btt.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  /* ---------- Back to top ---------- */
  document.querySelectorAll('.back-to-top').forEach(b => b.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'})));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Counters ---------- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    let started = false;
    const counterIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !started) {
          started = true;
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const iv = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(iv); }
            el.textContent = cur + (el.getAttribute('data-suffix') || '');
          }, 25);
        }
      });
    }, { threshold: 0.4 });
    counterIO.observe(el);
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Testimonial carousel ---------- */
  const slides = document.querySelectorAll('.testi-slide');
  const dotsWrap = document.querySelector('.testi-dots');
  if (slides.length) {
    let idx = 0;
    slides.forEach((s, i) => {
      const dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => showSlide(i));
      dotsWrap && dotsWrap.appendChild(dot);
    });
    function showSlide(n) {
      slides[idx].classList.remove('active');
      dotsWrap && dotsWrap.children[idx].classList.remove('active');
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('active');
      dotsWrap && dotsWrap.children[idx].classList.add('active');
    }
    setInterval(() => showSlide(idx + 1), 5500);
  }

  /* ---------- Gallery lightbox ---------- */
  const gItems = document.querySelectorAll('.g-item img');
  const lightbox = document.querySelector('.lightbox');
  if (gItems.length && lightbox) {
    const lbImg = lightbox.querySelector('img');
    let gIdx = 0;
    const srcs = Array.from(gItems).map(i => i.getAttribute('src'));
    gItems.forEach((img, i) => img.parentElement.addEventListener('click', () => { gIdx = i; open(); }));
    function open() { lbImg.src = srcs[gIdx]; lightbox.classList.add('active'); }
    lightbox.querySelector('.lb-close').addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.querySelector('.lb-next').addEventListener('click', () => { gIdx = (gIdx + 1) % srcs.length; lbImg.src = srcs[gIdx]; });
    lightbox.querySelector('.lb-prev').addEventListener('click', () => { gIdx = (gIdx - 1 + srcs.length) % srcs.length; lbImg.src = srcs[gIdx]; });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('active'); });
  }

  /* ---------- Custom cursor ---------- */
  const dot = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  if (dot && outline && window.matchMedia('(min-width:901px)').matches) {
    window.addEventListener('mousemove', e => {
      dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px';
      outline.style.left = e.clientX + 'px'; outline.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a,button,.g-item').forEach(el => {
      el.addEventListener('mouseenter', () => outline.style.transform = 'translate(-50%,-50%) scale(1.6)');
      el.addEventListener('mouseleave', () => outline.style.transform = 'translate(-50%,-50%) scale(1)');
    });
  }

  /* ---------- Forms: contact & booking (demo submit) ---------- */
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      window.location.href = 'thank-you.html';
    });
  });

});
