import { animate, stagger } from 'motion';
import { products } from './catalogue';
import { instagramPosts } from './instagram';

export function initializeStorefront() {
  const themeToggle = document.querySelector('.theme-toggle');
  const themeLabel = themeToggle.querySelector('.theme-label');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function updateThemeControl() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const destination = dark ? 'Light' : 'Dark';
    themeLabel.textContent = destination;
    themeToggle.setAttribute('aria-label', `Switch to ${destination.toLowerCase()} mode`);
    themeColor.content = dark ? '#2d1d24' : '#fff7f4';
  }

  themeToggle.addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('soap-garden-theme', root.dataset.theme); } catch {}
    updateThemeControl();
  });
  updateThemeControl();
  themeToggle.hidden = false;

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const desktop = window.matchMedia('(min-width: 761px)');

  function showMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  }

  menuToggle.addEventListener('click', () => showMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (!event.target.closest('a') || desktop.matches) return;
    showMenu(false);
    const target = event.target.closest('a').getAttribute('href');
    if (target.startsWith('#')) {
      const heading = document.querySelector(target)?.querySelector('h2');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({preventScroll: true});
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      showMenu(false);
      menuToggle.focus();
    }
  });
  desktop.addEventListener('change', () => showMenu(false));

  const floatingMascot = document.querySelector('.floating-mascot');
  const homeHeader = document.querySelector('#top');
  new IntersectionObserver(([header]) => {
    floatingMascot.hidden = header.isIntersecting;
  }).observe(homeHeader);

  floatingMascot.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    homeHeader.querySelector('.brand').focus({preventScroll: true});
    homeHeader.scrollIntoView();
  });

  const viewer = document.querySelector('.item-dialog');
  const viewerTitle = document.querySelector('#viewer-title');
  const viewerBody = document.querySelector('.dialog-body');
  let opener;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function productPhoto(id, alt, small = true) {
    const image = element('img');
    image.src = `/assets/products/${id}${small ? '-small' : ''}.webp`;
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    return image;
  }

  function openViewer(title, content, trigger) {
    opener = trigger;
    viewerTitle.textContent = title;
    viewerBody.replaceChildren(content);
    viewer.showModal();
  }

  viewer.addEventListener('close', () => {
    viewerBody.replaceChildren();
    opener?.focus({ preventScroll: true });
  });

  function showProduct(product, trigger) {
    const panel = element('div', 'product-detail');
    panel.append(productPhoto(product.id, product.name, false));
    for (const [index, detail] of (product.details ?? []).entries()) {
      panel.append(productPhoto(detail, `${product.name}, photo ${index + 2}`, false));
    }
    openViewer(product.name, panel, trigger);
  }

  for (const trigger of document.querySelectorAll('[data-hero-product]')) {
    const product = products.find(item => item.id === trigger.dataset.heroProduct);
    trigger.addEventListener('click', () => showProduct(product, trigger));
  }

  function productCard(product, originalTrigger = null) {
    const card = element('article', 'product-card');
    const trigger = element('button', 'product-trigger');
    trigger.type = 'button';
    if (originalTrigger) {
      trigger.tabIndex = -1;
      trigger.addEventListener('mousedown', event => event.preventDefault());
    }
    const photo = element('span', 'product-photo');
    photo.append(productPhoto(product.id, ''), element('span', 'product-badge', product.category));
    const label = element('span', 'product-label');
    label.append(element('strong', '', product.name), element('span', 'product-note', 'View details'));
    trigger.append(photo, label);
    trigger.addEventListener('click', () => showProduct(product, originalTrigger ?? trigger));
    card.append(trigger);
    return card;
  }

  function animatedRows(products, columns, rowsPerPage) {
    const rows = [];
    const rowCount = Math.min(rowsPerPage, Math.ceil(products.length / columns));
    for (let index = 0; index < rowCount; index += 1) {
      const start = Math.ceil(index * products.length / rowCount);
      const end = Math.ceil((index + 1) * products.length / rowCount);
      const items = products.slice(start, end);
      const row = element('div', 'catalogue-row');
      row.style.setProperty('--items', items.length);
      const track = element('div', 'catalogue-track');
      const group = element('div', 'catalogue-group');
      const cards = items.map(product => productCard(product));
      group.append(...cards);
      track.append(group);
      if (items.length > 1 && products.length >= columns) {
        row.classList.add('is-looping');
        const copies = Math.ceil(columns / items.length);
        for (let copyIndex = 0; copyIndex < copies; copyIndex += 1) {
          const copy = element('div', 'catalogue-group catalogue-copy');
          copy.setAttribute('aria-hidden', 'true');
          copy.append(...items.map((product, cardIndex) => productCard(product, cards[cardIndex].firstElementChild)));
          track.append(copy);
        }
      }
      row.append(track);
      rows.push(row);
    }
    return rows;
  }

  function paginatedGrid(grid, pager, status, motionToggle) {
    const rowsPerPage = motionToggle ? 3 : 2;
    let items = [];
    let page = 0;
    let pageSize = 0;
    const previous = element('button', 'button button-outline', 'Previous');
    const more = element('button', 'button button-primary', 'See more');
    previous.type = more.type = 'button';
    previous.setAttribute('aria-controls', grid.id);
    more.setAttribute('aria-controls', grid.id);
    pager.append(previous, more);
    motionToggle?.addEventListener('click', () => {
      const paused = grid.classList.toggle('motion-paused');
      motionToggle.textContent = paused ? 'Play animation' : 'Pause animation';
    });

    function layoutSize() {
      return Number(getComputedStyle(grid).getPropertyValue('--columns')) * rowsPerPage;
    }

    function render(moveFocus = false) {
      const start = page * pageSize;
      const shown = items.slice(start, start + pageSize);
      const columns = pageSize / rowsPerPage;
      const cards = motionToggle
        ? animatedRows(shown, columns, rowsPerPage)
        : shown.map(product => productCard(product));
      grid.replaceChildren(...cards);
      if (motionToggle) motionToggle.hidden = !cards.some(row => row.classList.contains('is-looping'));
      previous.hidden = page === 0;
      more.hidden = start + shown.length >= items.length;
      pager.hidden = previous.hidden && more.hidden;
      if (status) status.textContent = `${start + 1}–${start + shown.length} of ${items.length} pieces`;
      if (moveFocus) grid.querySelector('button')?.focus();
    }

    previous.addEventListener('click', () => {
      page -= 1;
      render(true);
    });
    more.addEventListener('click', () => {
      page += 1;
      render(true);
    });

    new ResizeObserver(() => {
      const nextSize = layoutSize();
      if (nextSize === pageSize) return;
      page = Math.floor(page * pageSize / nextSize);
      pageSize = nextSize;
      render();
    }).observe(grid);

    return selection => {
      items = selection;
      page = 0;
      pageSize = layoutSize();
      render();
    };
  }

  const showFeatured = paginatedGrid(
    document.querySelector('#featured-grid'), document.querySelector('#featured-pager'),
  );
  showFeatured(products.filter(product => product.featured));

  const showCatalogue = paginatedGrid(
    document.querySelector('#product-grid'), document.querySelector('#product-pager'),
    document.querySelector('#product-count'), document.querySelector('#catalogue-motion'),
  );
  const filters = document.querySelector('#category-filters');
  const categoryTiles = document.querySelector('#category-tiles');
  const categories = [
    ['Face Care', 'rose-face-gel'],
    ['Body & Hair', 'orange-frankincense-cream'],
    ['Lips & Gifts', 'strawberry-lip-balm'],
  ];

  function showCategory(category = '') {
    for (const button of [...filters.children, ...categoryTiles.children]) {
      button.setAttribute('aria-pressed', String(button.dataset.category === category));
    }
    showCatalogue(category ? products.filter(product => product.category === category) : products);
  }

  for (const category of ['', ...categories.map(([name]) => name)]) {
    const button = element('button', 'filter', category || 'All');
    button.type = 'button';
    button.dataset.category = category;
    button.addEventListener('click', () => showCategory(category));
    filters.append(button);
  }

  for (const [category, cover] of categories) {
    const button = element('button', 'category-tile');
    const frame = element('span', 'category-frame');
    button.type = 'button';
    button.dataset.category = category;
    frame.append(productPhoto(cover, '', false));
    const count = products.filter(product => product.category === category).length;
    button.append(frame, element('span', 'category-name', category), element('span', 'category-count', `${count} ${count === 1 ? 'piece' : 'pieces'}`));
    button.addEventListener('click', () => {
      showCategory(category);
      [...filters.children].find(filter => filter.dataset.category === category)?.focus();
    });
    categoryTiles.append(button);
  }

  for (const link of document.querySelectorAll('[data-show-all]')) {
    link.addEventListener('click', () => showCategory());
  }
  showCategory();

  const arrivalsRail = document.querySelector('#arrivals-rail');
  arrivalsRail.append(...products.map(product => productCard(product)));
  const rail = document.querySelector('#social-rail');

  for (const [index, post] of instagramPosts.entries()) {
    const title = `Instagram post ${index + 1}`;
    const card = element('article', 'social-card');
    const cover = element('a', 'social-cover');
    cover.href = post.url;
    cover.target = '_blank';
    cover.rel = 'noopener noreferrer';
    cover.setAttribute('aria-label', `Preview ${title}`);
    cover.append(productPhoto(post.cover, '', false));

    const caption = element('div', 'social-caption');
    const link = element('a', '', 'Open on Instagram');
    link.href = post.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    caption.append(link);
    card.append(cover, caption);
    rail.append(card);

    cover.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const panel = element('div', 'instagram-preview');
      const frame = element('iframe');
      frame.title = title;
      frame.src = `${post.url}embed/`;
      frame.allowFullscreen = true;
      frame.allow = 'encrypted-media; fullscreen; picture-in-picture';
      const external = link.cloneNode(true);
      external.className = 'viewer-link';
      panel.append(frame, external);
      openViewer(title, panel, cover);
    });
  }

  function connectCarousel(track, previous, next) {
    function updateControls() {
      previous.disabled = track.scrollLeft < 2;
      next.disabled = track.scrollWidth - track.clientWidth - track.scrollLeft < 2;
    }
    function scroll(direction) {
      const first = track.firstElementChild;
      if (!first?.nextElementSibling) return;
      const step = first.nextElementSibling.offsetLeft - first.offsetLeft;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollBy({ left: direction * step, behavior: reducedMotion ? 'instant' : 'smooth' });
    }
    previous.addEventListener('click', () => scroll(-1));
    next.addEventListener('click', () => scroll(1));
    track.addEventListener('scroll', updateControls, { passive: true });
    new ResizeObserver(updateControls).observe(track);
    updateControls();
  }

  connectCarousel(
    rail,
    document.querySelector('[aria-label="Previous Instagram post"]'),
    document.querySelector('[aria-label="Next Instagram post"]'),
  );
  connectCarousel(
    arrivalsRail,
    document.querySelector('[aria-label="Previous new arrivals"]'),
    document.querySelector('[aria-label="Next new arrivals"]'),
  );

  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const entrances = document.querySelectorAll(
      '.section-heading, .featured-grid, .category-grid, .discovery-filters, .arrivals-rail .product-card, .social-rail, .newsletter-inner > div, .footer-main > *, .section-wave',
    );
    const entranceObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('has-entered');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -24px', threshold: 0.04});
    entrances.forEach(entrance => entranceObserver.observe(entrance));
  }
  animateHero();
}

function animateHero() {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) return;
  const copy = animate('[data-hero-intro]', { opacity: [0.65, 1], y: [18, 0] }, {
    duration: 0.64, delay: stagger(0.09), ease: [0.22, 1, 0.36, 1],
  });
  const prints = animate('[data-hero-print]', { opacity: [0.66, 1], y: [28, 0], scale: [0.94, 1] }, {
    duration: 0.84, delay: stagger(0.13, { startDelay: 0.08 }), ease: [0.22, 1, 0.36, 1],
  });

  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    copy.complete();
    prints.complete();
  }, { once: true });
}
