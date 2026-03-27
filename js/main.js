// Collapse the navbar after clicking a nav link on small screens
const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
const navCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    }
  });
});
