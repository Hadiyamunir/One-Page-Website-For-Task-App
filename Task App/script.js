const sections = document.querySelectorAll('.section');
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}
function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(sec => {
    const boxTop = sec.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      sec.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
