// Bootstrap handles the accordion. Keep topic links and the address bar in sync.
$('.topics a').each(function () {
  const link = this;
  const panel = $(link.hash + '-answer');
  link.classList.toggle('active', panel.hasClass('show'));

  panel.on('show.bs.collapse', function () {
    link.classList.add('active');
    history.replaceState(null, '', link.hash);
  });
  panel.on('hide.bs.collapse', function () {
    link.classList.remove('active');
    if (location.hash === link.hash) history.replaceState(null, '', location.pathname);
  });

  function openTopic() {
    if ((location.hash || '#delivery') === link.hash) panel.collapse('show');
  }
  window.addEventListener('hashchange', openTopic);
  openTopic();
});
