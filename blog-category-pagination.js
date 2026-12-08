(() => {
  const mobilePages = document.querySelector('.blog-category-mobile-pages');
  if (!mobilePages) return;

  const main = mobilePages.parentElement;
  const desktopCards = main.querySelector('.blog-posts');
  const desktopPager = main.querySelector('.sw7-category-pagination');
  const requested = new URLSearchParams(location.search).get('blog-page');
  const templates = [...mobilePages.querySelectorAll('template[data-page]')];
  const template = templates.find(candidate => candidate.dataset.page === requested) || templates[0];
  const mobile = template.content.cloneNode(true);
  const mobileCards = mobile.querySelector('.blog-posts');
  const mobilePager = mobile.querySelector('.sw7-category-pagination');
  const phone = window.matchMedia('(width < 600px)');

  // Keep only the active card set in the document, including when the viewport changes.
  function updatePagination() {
    const cards = phone.matches ? mobileCards : desktopCards;
    const previousCards = phone.matches ? desktopCards : mobileCards;
    const pager = phone.matches ? mobilePager : desktopPager;
    const previousPager = phone.matches ? desktopPager : mobilePager;
    previousCards.remove();
    previousPager?.remove();
    mobilePages.before(cards);
    if (pager) mobilePages.before(pager);
  }
  updatePagination();
  phone.addEventListener('change', updatePagination);
})();
