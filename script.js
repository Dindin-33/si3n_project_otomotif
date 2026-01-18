document.querySelectorAll('.submenu-toggle').forEach(function(el) {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    this.parentElement.classList.toggle('show');
  });
});


