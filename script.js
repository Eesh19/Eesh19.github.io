// ===== Footer year =====
document.getElementById('footer-text').innerHTML =
  `&copy; ${new Date().getFullYear()} Eesh Agrawal &middot; Built with intent, one Order-to-Cash cycle at a time.`;

// ===== Project card "View details" toggle =====
document.querySelectorAll('.project-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.project-card');
    const points = card.querySelector('.project-points');
    const tools = card.querySelector('.project-tools');
    const isExpanded = button.getAttribute('aria-expanded') === 'true';

    points.classList.toggle('hidden');
    tools.classList.toggle('hidden');
    button.setAttribute('aria-expanded', String(!isExpanded));
    button.innerHTML = isExpanded ? 'View details &darr;' : 'Hide details &uarr;';
  });
});

// ===== Active nav link highlighting on scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function setActiveLink() {
  let currentId = sections[0]?.id;
  const scrollPos = window.scrollY + 100; // offset for sticky nav

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPos) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', setActiveLink);
window.addEventListener('load', setActiveLink);
