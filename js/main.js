/**
 * main.js — navigation, transitions, modals, reading progress, reactions.
 * Runs after loader.js fires the 'components:ready' event.
 */

document.addEventListener('components:ready', function () {
  'use strict';

  const homeView  = document.getElementById('home-view');
  const progress  = document.getElementById('reading-progress');
  const header    = document.getElementById('site-header');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const allPosts  = document.querySelectorAll('.post-detail');

  let currentPost     = null;
  const library = document.getElementById('all-posts');
  const blogSearch = document.getElementById('blog-search');
  const postIds = new Set(Array.from(allPosts, post => post.id));
  let returnPoint = null;
  history.scrollRestoration = 'manual';

  /* ── Reading progress ──────────────────────────────────────── */
  function updateProgress() {
    if (!currentPost) { progress.style.width = '0%'; progress.setAttribute('aria-valuenow','0'); return; }
    const total = document.body.scrollHeight - window.innerHeight;
    const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
    progress.style.width = pct + '%';
    progress.setAttribute('aria-valuenow', Math.round(pct));
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ── Sticky header ─────────────────────────────────────────── */
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // Contents lists include subheadings, diagrams and section markers.
  const sections = new Map();
  function connectContents(post) {
    const list = post.querySelector('.toc-list');
    if (!list) return;
    const headings = [...post.querySelectorAll('.article-content h2')];
    const markers = post.querySelectorAll('.article-content .section-marker');
    const find = (selector, text) =>
      [...post.querySelectorAll(selector)].find(el => el.textContent.includes(text));
    if (post.id === 'blog-ai') {
      headings.splice(1, 0, markers[0]);
      headings.push(markers[1]);
    } else if (post.id === 'blog6') {
      headings.splice(1, 0, find('.callout-label', 'ROWS vs RANGE')?.parentElement);
      headings.splice(3, 0, find('h3', 'Recursive CTEs'));
    } else if (post.id === 'blog7') {
      headings.splice(1, 0, markers[0]);
      headings.splice(3, 0, post.querySelector('.medallion-band'));
      headings.push(markers[1]);
    } else if (post.id === 'blog8') {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = 'Governance and feedback';
      item.append(link);
      list.lastElementChild.before(item);
    }
    list.querySelectorAll('a').forEach((link, index) => {
      const target = headings[index];
      if (!target) return;
      const route = post.id + '/section-' + (index + 1);
      sections.set(route, target);
      link.href = '#' + route;
      target.tabIndex = -1;
    });
    const menu = document.createElement('details');
    menu.className = 'mobile-contents';
    menu.innerHTML = '<summary>In this article</summary>';
    menu.append(list.cloneNode(true));
    post.querySelector('.article-content').prepend(menu);
  }
  allPosts.forEach(connectContents);

  /* Routes are restricted to articles and the two landing-page positions. */
  function renderRoute(restore = false) {
    const route = location.hash.slice(1);
    const id = route.split('/')[0];
    currentPost = postIds.has(id) ? id : null;
    closeNav();
    homeView.hidden = Boolean(currentPost);
    allPosts.forEach(post => post.classList.toggle('active', post.id === currentPost));
    if (currentPost) {
      const section = sections.get(route);
      const target = section || document.getElementById(currentPost);
      const menu = target.closest('.post-detail').querySelector('.mobile-contents');
      if (menu) menu.open = false;
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      if (section) section.scrollIntoView({behavior:'instant'});
      else window.scrollTo({top:0, behavior:'instant'});
    } else if (restore && returnPoint && returnPoint.hash === location.hash) {
      window.scrollTo({top:returnPoint.y, behavior:'instant'});
      returnPoint.link.focus({preventScroll:true});
    } else {
      const target = id === 'all-posts' ? library : homeView;
      target.focus({preventScroll:true});
      if (target === library) target.scrollIntoView({behavior:'instant'});
      else window.scrollTo({top:0, behavior:'instant'});
    }
    const title = currentPost && document.getElementById(currentPost).querySelector('.article-title');
    document.title = (title ? title.textContent.trim() : 'Data Insights Blog') + ' | Pharaoh Chirchir';
    updateProgress();
  }

  function navigate(hash, state = null) {
    if (location.hash !== hash) history.pushState(state, '', location.pathname + location.search + hash);
    renderRoute();
  }

  function showPost(link) {
    const id = link.dataset.post;
    if (!postIds.has(id)) return;
    if (!currentPost) {
      returnPoint = {y:window.scrollY, link, hash:location.hash};
    }
    navigate('#' + id, {fromIndex: !currentPost});
  }

  function backToArticles() {
    if (returnPoint && history.state?.fromIndex && returnPoint.link.closest('.entry')) {
      history.back();
    } else {
      history.replaceState(null, '', location.pathname + location.search + '#all-posts');
      renderRoute();
    }
  }

  window.addEventListener('popstate', () => renderRoute(true));

  function closeNav() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  /* ── Click delegation ──────────────────────────────────────── */
  document.addEventListener('click', function (e) {
    if (e.target.closest('a[href]') && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    const jump = e.target.closest('.toc-list a');
    if (jump && sections.has(jump.hash.slice(1))) {
      e.preventDefault();
      history.replaceState(history.state, '', jump.hash);
      renderRoute();
      return;
    }
    const postLink = e.target.closest('.post-link');
    if (postLink && !postLink.classList.contains('back-to-home')) {
      e.preventDefault();
      showPost(postLink);
      return;
    }
    if (e.target.closest('.back-to-home')) { e.preventDefault(); backToArticles(); return; }
    if (e.target.closest('.home-trigger')) { e.preventDefault(); navigate(''); return; }
    if (e.target.closest('a[href="#all-posts"], [data-search-jump]')) {
      e.preventDefault();
      navigate('#all-posts');
      if (e.target.closest('[data-search-jump]')) blogSearch.focus({preventScroll:true});
      return;
    }

  const mt = e.target.closest('.modal-trigger');
    if (mt) { e.preventDefault(); closeNav(); openModal(mt.getAttribute('data-modal')); return; }
    const cb = e.target.closest('.modal-close-btn');
    if (cb) { closeModal(cb.closest('.modal-overlay')); return; }
    if (e.target.classList.contains('modal-overlay')) { closeModal(e.target); }

    const rb = e.target.closest('.reaction-btn');
    if (rb) { handleReaction(rb); return; }
    const sb = e.target.closest('.share-btn');
    if (sb) { handleShare(sb); return; }
  });

  document.querySelectorAll('.home-trigger').forEach(function(el) {
    el.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(''); }
    });
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeNav();
      hamburger.focus();
    }
  });

  hamburger.addEventListener('click', function () {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target) && navLinks.classList.contains('open')) closeNav();
  });

  /* ── Modals ─────────────────────────────────────────────────── */
  let modalTrigger;
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    modalTrigger = document.activeElement;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { const b = m.querySelector('.modal-close-btn'); if (b && m.classList.contains('open')) b.focus(); }, 80);
  }
  function closeModal(m) {
    if (!m) return;
    m.classList.remove('open');
    if (modalTrigger?.offsetWidth) modalTrigger.focus({preventScroll:true});
    else hamburger.focus();
    document.body.style.overflow = '';
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.open').forEach(closeModal);
  });

  /* ══════════════════════════════════════════════════════════════
     REACTION SYSTEM — persisted in localStorage per post
  ══════════════════════════════════════════════════════════════ */

  const REACTIONS = [
    { key: 'insightful', emoji: '💡', label: 'Insightful' },
    { key: 'helpful',    emoji: '🙌', label: 'Helpful'    },
    { key: 'inspiring',  emoji: '🔥', label: 'Inspiring'  },

  ];

  // Reactions are private to this browser. Discard old placeholder counts.
  const sessionReactions = new Map();
  function loadRx(id) {
    if (sessionReactions.has(id)) return sessionReactions.get(id);
    let user = {};
    try { user = JSON.parse(localStorage.getItem('rx_v1_' + id))?.user || {}; } catch {}
    if (typeof user !== 'object') user = {};
    sessionReactions.set(id, user);
    return user;
  }

  function initRx(post) {
    const row = post.querySelector('.reactions-row');
    if (!row) return;
    const user = loadRx(post.id);
    REACTIONS.forEach(({key, label, emoji}) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'reaction-btn';
      btn.textContent = emoji + ' ' + label;
      btn.setAttribute('aria-pressed', String(Boolean(user[key])));
      btn.classList.toggle('reacted', Boolean(user[key]));
      btn.dataset.reaction = key;
      row.appendChild(btn);
    });
    const note = post.querySelector('.reactions-thanks');
    if (note) {
      note.setAttribute('role','status');
      note.textContent = 'Your reactions are private to this browser.';
    }
  }

  function handleReaction(btn) {
    const post = btn.closest('.post-detail');
    const key = btn.dataset.reaction;
    const user = loadRx(post.id);
    user[key] = !user[key];
    btn.classList.toggle('reacted', user[key]);
    btn.setAttribute('aria-pressed', String(user[key]));
    try { localStorage.setItem('rx_v1_' + post.id, JSON.stringify({user})); } catch {
      const note = post.querySelector('.reactions-thanks');
      if (note) note.textContent = 'Reactions are available for this visit only.';
    }
  }

  async function handleShare(btn) {
    const url = location.origin + location.pathname + '#' + btn.closest('.post-detail').id;
    const original = btn.textContent;
    btn.disabled = true;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = '✓ Link copied';
      setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 2000);
    } catch {
      btn.disabled = false;
      window.prompt('Copy this article link', url);
    }
  }

  /* Article library. Match explicit topics, not substrings like "ai" in "explain". */
  const filters = Array.from(library.querySelectorAll('[data-filter]'));
  const order = document.getElementById('article-order');
  const grid = library.querySelector('.entries');
  const results = document.getElementById('blog-results-note');
  const empty = library.querySelector('.no-matches');
  const normalize = str => str.toLowerCase().replace(/powerbi/g,'power bi').replace(/[^a-z0-9]+/g,' ').trim();
  const entries = Array.from(grid.children, card => ({
    card,
    date: card.querySelector('time').dateTime,
    minutes: Number(card.dataset.minutes),
    topics: card.dataset.topics.split(' '),
    words: normalize(card.dataset.keywords + ' ' + card.querySelector('.category').textContent + ' ' + card.querySelector('h3').textContent + ' ' + card.querySelector('p').textContent).split(' ')
  }));
  let active = 'all';

  function filterArticles() {
    const query = normalize(blogSearch.value).split(' ').filter(Boolean);
    let count = 0;
    entries.forEach(({card, topics, words}) => {
      const matches = query.every(term => words.some(word => word.startsWith(term)));
      card.hidden = !matches || (active !== 'all' && !topics.includes(active));
      if (!card.hidden) count++;
    });
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === active)));
    empty.hidden = count > 0;
    results.textContent = count;
    results.setAttribute('aria-label', count + (count === 1 ? ' article' : ' articles'));
  }

  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter;
    filterArticles();
  }));
  blogSearch.addEventListener('input', filterArticles);
  order.addEventListener('change', () => {
    const newest = (a,b) => b.date.localeCompare(a.date);
    const compare = order.value === 'quick' ? (a,b) => a.minutes - b.minutes || newest(a,b)
      : order.value === 'oldest' ? (a,b) => newest(b,a) : newest;
    entries.sort(compare).forEach(({card}) => grid.appendChild(card));
  });
  document.getElementById('show-all').addEventListener('click', () => {
    active = 'all';
    blogSearch.value = '';
    filterArticles();
    blogSearch.focus();
  });
  filterArticles();
  if (location.hash) renderRoute();

  // Init reactions for all posts
  allPosts.forEach(initRx);

});
