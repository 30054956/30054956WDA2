// Saving is disabled. Display only items saved during earlier visits.
let saved = [];
try {
  const items = JSON.parse(localStorage.getItem('meech-wishlist'));
  if (Array.isArray(items)) saved = items;
} catch {
  // Browsers can block local storage.
}
if (saved.length) {
  const badge = document.querySelector('.saved-count');
  badge.textContent = saved.length;
  badge.hidden = false;
  badge.parentElement.setAttribute('aria-label', 'Wishlist, ' + saved.length + ' saved');
}
