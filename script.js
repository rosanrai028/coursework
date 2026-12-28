const EMAIL = 'roshanrai028@gmail.com';
const root = document.documentElement;
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

document.getElementById('theme').addEventListener('click', () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = isDark ? 'light' : 'dark';
});

document.getElementById('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast('Email address copied');
  } catch {
    // Clipboard is blocked over plain HTTP, so show the address instead
    showToast(EMAIL);
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
