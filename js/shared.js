// Software Design School — Shared JS

// Copy-to-clipboard for Claude prompts
document.addEventListener('click', function(e) {
  if (!e.target.classList.contains('claude-prompt__copy')) return;

  var btn = e.target;
  var prompt = btn.closest('.claude-prompt');
  if (!prompt) return;

  // Get text content, excluding the button itself
  var clone = prompt.cloneNode(true);
  var copyBtn = clone.querySelector('.claude-prompt__copy');
  if (copyBtn) copyBtn.remove();
  var text = clone.textContent.trim();

  navigator.clipboard.writeText(text).then(function() {
    btn.textContent = 'Copied!';
    btn.classList.add('claude-prompt__copy--copied');
    setTimeout(function() {
      btn.textContent = 'Copy';
      btn.classList.remove('claude-prompt__copy--copied');
    }, 2000);
  });
});

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
  var link = e.target.closest('a[href^="#"]');
  if (!link) return;

  var target = document.querySelector(link.getAttribute('href'));
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
