(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  if (btn) btn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  var menu = document.getElementById('menuToggle'), bar = document.getElementById('topbar');
  if (menu && bar) menu.addEventListener('click', function () {
    var open = bar.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Rotating roles/skills (same phrases as before, now respects reduced motion)
  var a = document.getElementById('dynamic-role'), b = document.getElementById('dynamic-skill');
  if (!a || !b) return;
  var roles = ['AI Engineer 🤖', 'Gamer 🎮', 'Researcher 🔬', 'Code Wizard ✨', 'Tech Blogger 📝', 'Lecturer 🎓'];
  var skills = ['Large Language Models 🧠', 'Debugging at 3 AM 🌙', 'Deep Learning 🧮', 'Turning Coffee into Code ⚡', 'Multi-Modal AI 🎨', 'Knowledge Graphs 📚'];
  a.textContent = roles[0]; b.textContent = skills[0];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var i = 0;
  setInterval(function () {
    i = (i + 1) % roles.length;
    [a, b].forEach(function (el, k) {
      el.classList.add('swap');
      setTimeout(function () { el.textContent = (k ? skills : roles)[i]; el.classList.remove('swap'); }, 250);
    });
  }, 3200);
})();
