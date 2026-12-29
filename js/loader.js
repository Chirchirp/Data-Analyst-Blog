/**
 * loader.js
 * ─────────────────────────────────────────────────────────────
 * Fetches and injects every HTML component / post fragment into
 * the page before main.js runs. All components live in separate
 * files, keeping the codebase modular and easy to extend.
 *
 * To add a new blog post:
 *   1. Create posts/blog7.html  (copy an existing post as a template)
 *   2. Add 'blog7' to the POSTS array below
 *   3. Add its card to components/home.html?v=014d52f79ccd (entries section)
 *   That's it — no changes to index.html or main.js needed.
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  /* ── Component manifest ──────────────────────────────────── */

  const COMPONENTS = [
    { slot: 'slot-header', file: 'components/header.html?v=83d860e4f8b2' },
    { slot: 'slot-home',   file: 'components/home.html?v=014d52f79ccd'   },
    { slot: 'slot-footer', file: 'components/footer.html?v=6ed81125a183' },
    { slot: 'slot-modals', file: 'components/modals.html?v=3a6d0f5adf25' },
  ];

  /**
   * Post manifest — order controls DOM order (not display order).
   * Display order is determined by the navigation logic in main.js.
   * Add new posts here and in components/home.html?v=014d52f79ccd.
   */
  const POSTS = [
    'blog8',
    'blog7',
    'blog-ai',
    'blog5',
    'blog6',
    'blog2',
    'blog1',
    'blog3',
    'blog4',
  ];

  async function fetchFragment(file) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(file, {signal: AbortSignal.timeout?.(12000)});
        const html = await res.text();
        if (!res.ok || /<!doctype html/i.test(html)) throw Error('Invalid fragment ' + file);
        return html;
      } catch (error) {
        if (attempt) throw error;
      }
    }
  }

  /**
   * Fetch an HTML fragment and inject it into a DOM slot.
   * @param {string} slot - ID of the target element
   * @param {string} file - Path to the HTML fragment
   * @returns {Promise<void>}
   */
  async function injectFragment(slot, file) {
    const el = document.getElementById(slot);
    if (!el) {
      console.warn(`[loader] Slot #${slot} not found in DOM.`);
      return;
    }
    try {
      el.innerHTML = await fetchFragment(file);
    } catch (err) {
      console.error(`[loader] Failed to load ${file}:`, err);
      el.innerHTML = `<p class="load-error">Could not load ${file}.</p>`;
    }
  }

  /* ── Main load sequence ──────────────────────────────────── */

  async function loadAll() {
    // 1. Load structural components in parallel
    const componentPromises = COMPONENTS.map(({ slot, file }) =>
      injectFragment(slot, file)
    );

    // 2. Load all post fragments into the posts slot in parallel,
    //    then append them all to the slot in declaration order.
    const postsSlot = document.getElementById('slot-posts');
    const postPromises = POSTS.map(async (id) => {
      const file = `posts/${id}.html`;
      try {
        const html = await fetchFragment(file);
        return { id, html };
      } catch (err) {
        console.error(`[loader] Failed to load post ${file}:`, err);
        return { id, html: `<div class="post-detail" id="${id}"><div class="load-error"><p>This article could not load.</p><a href="">Retry</a> · <a href="#all-posts">All articles</a></div></div>` };
      }
    });

    const [, ...postResults] = await Promise.all([
      Promise.all(componentPromises),
      ...postPromises,
    ]);

    // Append posts in order
    if (postsSlot) {
      postResults.forEach(({ html }) => {
        postsSlot.insertAdjacentHTML('beforeend', html);
      });
    }

    // 3. Signal that all content is ready — main.js listens for this
    if (!document.querySelector('#site-header') || !document.querySelector('#all-posts')) {
      document.body.innerHTML = '<p class="load-error">The blog could not load. <a href="">Try again</a></p>';
      return;
    }
    document.dispatchEvent(new CustomEvent('components:ready'));
  }

  // Kick off as soon as the script runs (body is parsed)
  loadAll();
})();
