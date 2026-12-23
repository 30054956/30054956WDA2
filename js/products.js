// Each item appears once. The URL selects which of the six cards to show.
const cards = document.querySelectorAll('.product');
const filters = document.querySelectorAll('[data-filter]');
const title = document.querySelector('.collection-title');
const wishlistLink = document.querySelector('.saved-link');

function showProducts() {
  const category = location.hash.slice(1);
  const wishlist = category === 'saved';
  const filter = Array.from(filters).find(button => button.dataset.filter === category);
  const all = !wishlist && (!filter || category === 'all');
  let count = 0;

  cards.forEach(card => {
    const inWishlist = saved.includes(card.dataset.item);
    const matches = card.dataset.groups.split(' ').includes(category);
    card.hidden = wishlist ? !inWishlist : !all && !matches;
    if (!card.hidden) count++;
    card.querySelector('.save').setAttribute('aria-pressed', inWishlist);
    card.querySelector('.save span').textContent = inWishlist ? 'Saved' : 'Save';
  });

  filters.forEach(button => {
    const active = all ? button.dataset.filter === 'all' : button === filter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  });
  title.textContent = wishlist ? 'Your wishlist' : all ? 'Browse collections' : filter.textContent;
  title.classList.toggle('sr-only', !wishlist && (all || filter.offsetWidth > 0) && innerWidth >= 768);
  wishlistLink.textContent = wishlist ? 'All products' : 'Wishlist';
  wishlistLink.href = wishlist ? '#all' : '#saved';
  document.querySelector('.mobile-campaign').hidden = !all;
  document.querySelector('.empty').hidden = count > 0;
  document.querySelector('#result-count').textContent = count + (count === 1 ? ' product shown' : ' products shown');
}

filters.forEach(button => button.onclick = () => { location.hash = button.dataset.filter; });
window.addEventListener('hashchange', showProducts);
window.matchMedia('(min-width: 768px)').addEventListener('change', showProducts);
showProducts();

// Bootstrap opens and closes Quick View. Fill it from the clicked card.
$('#quick-view').on('show.bs.modal', function (event) {
  const card = event.relatedTarget.closest('.product');
  const name = card.querySelector('h3').textContent;
  this.querySelector('img').src = card.querySelector('img').src;
  this.querySelector('img').alt = name;
  this.querySelector('h2').textContent = name;
  this.querySelector('.piece-price').textContent = card.querySelector('.price').textContent;
  this.querySelector('.piece-description').textContent = card.querySelector('.description').textContent;
  this.querySelector('.enquire').href = 'contact.html?topic=product&item=' + encodeURIComponent(name);
});
