/* =========================================================
   main.js — shared behaviour across every page
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- mobile nav toggle ---- */
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // close menu after a link is tapped (mobile)
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => links.classList.remove('is-open'));
    });
  }

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---- footer year ---- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

});

const heroVideo = document.getElementById("heroVideo");
const playButton = document.getElementById("playButton");

if (playButton && heroVideo) playButton.addEventListener("click", () => {

    heroVideo.currentTime = 0; // Always start from beginning
    heroVideo.play();

    playButton.style.transform = "translate(-50%, -50%) scale(1.8)";
    playButton.style.opacity = "0";

    setTimeout(() => {
        playButton.style.display = "none";
    }, 500);

});

if (heroVideo && playButton) heroVideo.addEventListener("ended", () => {

    playButton.style.display = "flex";
    playButton.style.opacity = "1";
    playButton.style.transform = "translate(-50%, -50%) scale(1)";

});
/* ---- Stage 2: typewriter, pipeline status, count-up stats ---- */
(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const tw = document.getElementById('typewriter');
  if (tw && !reduceMotion) {
    const phrases = ['AI automation systems', 'n8n workflows', 'Make.com pipelines',
                     'Zapier automations', 'Gemini AI agents', 'social media automation'];
    let pi = 0, ci = phrases[0].length, deleting = false;
    (function tick() {
      const word = phrases[pi];
      if (!deleting) {
        if (ci < word.length) { ci++; tw.textContent = word.slice(0, ci); return setTimeout(tick, 65); }
        deleting = true; return setTimeout(tick, 1700);
      }
      if (ci > 0) { ci--; tw.textContent = word.slice(0, ci); return setTimeout(tick, 32); }
      deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 320);
    })();
  }

  const status = document.getElementById('pipeline-status');
  if (status && !reduceMotion) {
    const msgs = ['New form entry received…', 'Gemini AI is writing the content…',
                  'n8n / Make is routing the workflow…', 'Published to Instagram & LinkedIn ✓'];
    let i = 0;
    status.textContent = msgs[0];
    setInterval(() => { i = (i + 1) % msgs.length; status.textContent = msgs[i]; }, 2000);
  }

  const nums = document.querySelectorAll('.stat-num');
  if (nums.length && 'IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        const target = parseInt(entry.target.textContent, 10);
        if (isNaN(target)) return;
        const start = performance.now(), dur = 1100;
        (function step(now) {
          const t = Math.min((now - start) / dur, 1);
          entry.target.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.4 });
    nums.forEach(n => io.observe(n));
  }
})();
