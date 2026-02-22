/* Subtle Apple-like motion: scroll reveal + gentle blob parallax */

(function () {
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) e.target.classList.add('in');
    }
  }, { threshold: 0.12 });

  reveals.forEach(el => io.observe(el));

  const blob1 = document.querySelector('.liquid');
  const blob2 = document.querySelector('.liquid2');

  if (blob1 || blob2) {
    window.addEventListener('mousemove', (ev) => {
      const x = (ev.clientX / window.innerWidth - 0.5);
      const y = (ev.clientY / window.innerHeight - 0.5);
      if (blob1) blob1.style.transform = `translate3d(${x*14}px, ${y*10}px, 0)`;
      if (blob2) blob2.style.transform = `translate3d(${x*-10}px, ${y*-8}px, 0)`;
    }, { passive: true });
  }

  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
