
// Smooth navigation for the website
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (event) {
    const target = document.querySelector(this.getAttribute('href'));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Update footer year automatically
const year = document.querySelector('footer span:last-child');

if (year) {
  year.textContent = '© ' + new Date().getFullYear();
}
