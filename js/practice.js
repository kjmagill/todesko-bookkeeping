(function () {
  // Native links retain URL/history and work without JavaScript. Move keyboard
  // focus to the chosen explanation, without a second scroll animation.
  document.querySelectorAll('.service-index > a').forEach(function (link) {
    link.addEventListener('click', function () {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) target.focus({ preventScroll: true });
    });
  });
  // Make the existing checkbox menu label a conventional keyboard control.
  var label = document.querySelector('.nav-toggle');
  var checkbox = document.querySelector('.nav-check');
  if (label && checkbox) {
    checkbox.tabIndex = -1;
    label.tabIndex = 0;
    label.setAttribute('role', 'button');
    label.setAttribute('aria-controls', 'nav-panel');
    label.addEventListener('keydown', function (event) {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event('change'));
      }
    });
  }
})();
