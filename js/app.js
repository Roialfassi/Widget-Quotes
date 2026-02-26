// ============================================
// Widget Quotes v2.0 — Main Application
// ============================================
(function () {
  'use strict';

  // --- State ---
  const state = {
    currentTab: 'home',
    activeCategory: 'all',
    favorites: JSON.parse(localStorage.getItem('wq_favorites') || '[]'),
    fontSize: localStorage.getItem('wq_fontSize') || 'medium',
    theme: localStorage.getItem('wq_theme') || 'auto',
    accent: localStorage.getItem('wq_accent') || 'purple',
    reduceMotion: localStorage.getItem('wq_reduceMotion') === 'true',
    onboarded: localStorage.getItem('wq_onboarded') === 'true',
    dailyQuoteId: null,
    quotesViewed: JSON.parse(localStorage.getItem('wq_viewed') || '[]'),
    streak: JSON.parse(localStorage.getItem('wq_streak') || '{"count":0,"lastDate":""}'),
    searchActive: false,
    obSlide: 0,
    widgetStyle: 'glass',
    widgetQuoteId: null,
  };

  // --- DOM ---
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const dom = {};
  function cacheDom() {
    const ids = [
      'splash','app','greeting','dateDisplay','header','streakBadge','streakCount',
      'searchBtn','themeToggle','searchOverlay','searchInput','searchClose','searchResults',
      'pullIndicator','statsBar','statQuotesRead','statFavorites','statStreak',
      'featuredCard','featuredQuote','featuredAuthor','featuredParticles',
      'favoriteBtn','shareBtn','copyBtn','widgetBtn','refreshBtn',
      'collectionsScroll','categoryChips','quotesGrid','quotesTitle','shuffleBtn',
      'favoritesSection','favoritesList','favCount','navFavBadge',
      'settingsPanel','darkModeToggle','colorPicker','fontDecrease','fontIncrease','fontSizeValue',
      'reduceMotionToggle','exportFavorites','clearData',
      'widgetOverlay','widgetClose','widgetStyles','widgetPreview','widgetQuote','widgetAuthor',
      'bottomNav','toast','modalOverlay','modalQuote','modalAuthor','modalCategory',
      'modalClose','modalFavorite','modalWidget','modalShare','modalCopy',
      'onboarding','onboardingSlides','obDots','obNextBtn','obNextText',
      'confetti',
    ];
    ids.forEach(id => { dom[id] = document.getElementById(id) || $(`#${id}`); });
  }

  // --- Utilities ---
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function getDayOfYear() {
    const now = new Date(); const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function formatDate() {
    return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  }

  function getGreeting() {
    const h = new Date().getHours();
    if (h < 5) return 'Good night';
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    if (h < 21) return 'Good evening';
    return 'Good night';
  }

  function isFav(id) { return state.favorites.includes(id); }
  function saveFavs() { localStorage.setItem('wq_favorites', JSON.stringify(state.favorites)); }

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    clearTimeout(dom.toast._t);
    dom.toast._t = setTimeout(() => dom.toast.classList.remove('show'), 2200);
  }

  function haptic() {
    if (navigator.vibrate) navigator.vibrate(10);
  }

  function trackView(id) {
    if (!state.quotesViewed.includes(id)) {
      state.quotesViewed.push(id);
      localStorage.setItem('wq_viewed', JSON.stringify(state.quotesViewed));
    }
  }

  // --- Streak ---
  function updateStreak() {
    const today = new Date().toDateString();
    if (state.streak.lastDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (state.streak.lastDate === yesterday) {
      state.streak.count++;
    } else if (state.streak.lastDate !== today) {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    localStorage.setItem('wq_streak', JSON.stringify(state.streak));
  }

  function renderStreak() {
    if (state.streak.count > 0) {
      dom.streakBadge.style.display = 'inline-flex';
      dom.streakCount.textContent = state.streak.count;
    }
  }

  // --- Theme ---
  function initTheme() {
    if (state.theme === 'dark') setTheme('dark');
    else if (state.theme === 'light') setTheme('light');
    else setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }

  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    state.theme = t;
    localStorage.setItem('wq_theme', t);
    if (dom.darkModeToggle) dom.darkModeToggle.checked = t === 'dark';
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#111015' : '#fef7ff');
  }

  function toggleTheme() { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }

  // --- Accent Color ---
  function setAccent(a) {
    document.documentElement.setAttribute('data-accent', a);
    state.accent = a;
    localStorage.setItem('wq_accent', a);
    dom.colorPicker.querySelectorAll('.color-dot').forEach(d => d.classList.toggle('active', d.dataset.accent === a));
  }

  // --- Font Size ---
  const SIZES = [{ l: 'Small', s: 0.85 }, { l: 'Medium', s: 1 }, { l: 'Large', s: 1.15 }, { l: 'X-Large', s: 1.3 }];
  function initFontSize() { applySize(SIZES.findIndex(f => f.l.toLowerCase() === state.fontSize) || 1); }
  function applySize(i) {
    const s = SIZES[i]; state.fontSize = s.l.toLowerCase();
    localStorage.setItem('wq_fontSize', state.fontSize);
    document.documentElement.style.setProperty('--font-scale', s.s);
    if (dom.fontSizeValue) dom.fontSizeValue.textContent = s.l;
  }
  function sizeIdx() { return Math.max(0, SIZES.findIndex(f => f.l.toLowerCase() === state.fontSize)); }

  // --- Reduce Motion ---
  function initReduceMotion() {
    document.documentElement.setAttribute('data-reduce-motion', state.reduceMotion);
    if (dom.reduceMotionToggle) dom.reduceMotionToggle.checked = state.reduceMotion;
  }

  // --- Daily Quote ---
  function getDailyQuote() { return QUOTES[getDayOfYear() % QUOTES.length]; }

  // --- Particles ---
  function createParticles() {
    if (state.reduceMotion) return;
    dom.featuredParticles.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = Math.random() * 30 + '%';
      p.style.animationDelay = Math.random() * 8 + 's';
      p.style.animationDuration = (6 + Math.random() * 6) + 's';
      p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
      dom.featuredParticles.appendChild(p);
    }
  }

  // --- Confetti ---
  function fireConfetti() {
    if (state.reduceMotion) return;
    const canvas = dom.confetti;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#ff6b8a', '#7c3aed', '#f59e0b', '#10b981', '#2563eb', '#ec4899'];
    const pieces = [];
    for (let i = 0; i < 60; i++) {
      pieces.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 100,
        y: canvas.height * 0.6,
        vx: (Math.random() - 0.5) * 12,
        vy: -8 - Math.random() * 8,
        size: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10,
        life: 1,
      });
    }
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach(p => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.rot += p.vr;
        p.life -= 0.015; p.vx *= 0.99;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI / 180);
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      frame++;
      if (alive && frame < 120) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(draw);
  }

  // --- Featured Card ---
  function renderFeatured(quote) {
    if (!quote) quote = getDailyQuote();
    state.dailyQuoteId = quote.id;
    trackView(quote.id);

    const grad = dom.featuredCard.querySelector('.featured-gradient');
    grad.style.background = FEATURED_GRADIENTS[quote.id % FEATURED_GRADIENTS.length];

    dom.featuredQuote.textContent = `\u201C${quote.text}\u201D`;
    dom.featuredAuthor.textContent = quote.author;
    updateFeaturedFav();
    createParticles();

    dom.featuredCard.style.animation = 'none';
    dom.featuredCard.offsetHeight;
    dom.featuredCard.style.animation = '';
  }

  function updateFeaturedFav() {
    dom.favoriteBtn.classList.toggle('favorited', isFav(state.dailyQuoteId));
  }

  function loadRandomFeatured() {
    haptic();
    renderFeatured(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }

  // --- Collections ---
  function renderCollections() {
    dom.collectionsScroll.innerHTML = COLLECTIONS.map(c => `
      <div class="collection-card" data-collection="${c.id}">
        <div class="collection-card-bg" style="background: ${c.gradient};"></div>
        <div class="collection-card-content">
          <div class="collection-card-name">${c.name}</div>
          <div class="collection-card-count">${c.quoteIds.length} quotes</div>
        </div>
      </div>
    `).join('');
  }

  // --- Categories ---
  function renderCategories() {
    dom.categoryChips.innerHTML = CATEGORIES.map(cat => `
      <button class="chip ${cat.id === state.activeCategory ? 'active' : ''}" data-category="${cat.id}">
        <span class="chip-icon">${cat.icon}</span>${cat.name}
      </button>
    `).join('');
  }

  function setCategory(catId) {
    state.activeCategory = catId;
    dom.categoryChips.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.dataset.category === catId));
    const cat = CATEGORIES.find(c => c.id === catId);
    dom.quotesTitle.textContent = catId === 'all' ? 'All Quotes' : `${cat.name} Quotes`;
    renderGrid();
  }

  // --- Quotes Grid ---
  function getFiltered() {
    if (state.activeCategory === 'all') return QUOTES;
    return QUOTES.filter(q => q.category === state.activeCategory);
  }

  function renderGrid(doShuffle) {
    let quotes = getFiltered();
    if (doShuffle) quotes = shuffle(quotes);

    dom.quotesGrid.innerHTML = quotes.map((q, i) => {
      const color = CARD_COLORS[i % CARD_COLORS.length];
      return `
        <div class="quote-card" data-id="${q.id}" data-color="${color}">
          <p class="quote-card-text">\u201C${q.text}\u201D</p>
          <div class="quote-card-footer">
            <span class="quote-card-author">${q.author}</span>
            <button class="quote-card-fav ${isFav(q.id) ? 'favorited' : ''}" data-id="${q.id}" aria-label="Favorite">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Scroll-reveal with IntersectionObserver
    initScrollReveal();
  }

  // --- IntersectionObserver for scroll reveal ---
  let observer;
  function initScrollReveal() {
    if (observer) observer.disconnect();
    if (state.reduceMotion) {
      dom.quotesGrid.querySelectorAll('.quote-card').forEach(c => c.classList.add('revealed'));
      return;
    }
    observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    dom.quotesGrid.querySelectorAll('.quote-card').forEach(c => observer.observe(c));
  }

  // Explore cards scroll-reveal
  function initExploreReveal() {
    if (state.reduceMotion) {
      $$('.explore-category-card').forEach(c => c.classList.add('revealed'));
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$('.explore-category-card').forEach(c => obs.observe(c));
  }

  // --- Favorites ---
  function toggleFav(id) {
    const idx = state.favorites.indexOf(id);
    if (idx > -1) {
      state.favorites.splice(idx, 1);
      showToast('Removed from favorites');
    } else {
      state.favorites.push(id);
      showToast('Added to favorites');
      fireConfetti();
    }
    haptic();
    saveFavs();
    updateAllFavUI();
  }

  function updateAllFavUI() {
    updateFeaturedFav();
    dom.quotesGrid.querySelectorAll('.quote-card-fav').forEach(b => {
      b.classList.toggle('favorited', isFav(parseInt(b.dataset.id)));
    });
    const count = state.favorites.length;
    if (dom.navFavBadge) { dom.navFavBadge.style.display = count > 0 ? 'flex' : 'none'; dom.navFavBadge.textContent = count; }
    if (dom.favCount) dom.favCount.textContent = count;
    if (state.currentTab === 'favorites') renderFavs();
    if (dom.modalOverlay.classList.contains('active')) {
      const mid = parseInt(dom.modalOverlay.dataset.quoteId);
      dom.modalFavorite.classList.toggle('favorited', isFav(mid));
    }
    updateStats();
  }

  function renderFavs() {
    const favQuotes = QUOTES.filter(q => state.favorites.includes(q.id));
    if (!favQuotes.length) {
      dom.favoritesList.innerHTML = `<div class="favorites-empty"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><p>No favorites yet.<br>Tap the heart on any quote to save it here.</p></div>`;
      return;
    }
    dom.favoritesList.innerHTML = favQuotes.map((q, i) => `
      <div class="favorite-item" style="animation-delay:${i * 0.04}s" data-id="${q.id}">
        <div class="favorite-item-content">
          <p class="favorite-item-quote">\u201C${q.text}\u201D</p>
          <span class="favorite-item-author">${q.author}</span>
        </div>
        <button class="favorite-remove" data-id="${q.id}" aria-label="Remove">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    `).join('');
  }

  // --- Stats ---
  function updateStats() {
    if (dom.statQuotesRead) dom.statQuotesRead.textContent = state.quotesViewed.length;
    if (dom.statFavorites) dom.statFavorites.textContent = state.favorites.length;
    if (dom.statStreak) dom.statStreak.textContent = state.streak.count;
  }

  // --- Explore ---
  function renderExplore() {
    let el = $('#exploreSection');
    if (el) { el.style.display = ''; setTimeout(initExploreReveal, 50); return; }

    el = document.createElement('section');
    el.className = 'explore-section'; el.id = 'exploreSection';

    const cards = CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => {
      const count = QUOTES.filter(q => q.category === cat.id).length;
      return `<div class="explore-category-card" data-category="${cat.id}" style="transition-delay:${i * 0.04}s"><div class="explore-cat-icon" style="background:${cat.color}12;color:${cat.color};">${cat.icon}</div><div class="explore-cat-info"><div class="explore-cat-name">${cat.name}</div><div class="explore-cat-count">${count} quotes</div></div><div class="explore-cat-arrow"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></div></div>`;
    }).join('');

    el.innerHTML = `<div class="explore-hero"><h2 class="explore-hero-text">Discover quotes that speak to you</h2><p class="explore-hero-sub">Browse ${QUOTES.length} quotes across ${CATEGORIES.length - 1} categories</p></div>${cards}`;

    const qs = $('.quotes-section');
    qs.parentElement.insertBefore(el, qs);

    el.querySelectorAll('.explore-category-card').forEach(card => {
      card.addEventListener('click', () => { switchTab('home'); setTimeout(() => setCategory(card.dataset.category), 100); });
    });

    setTimeout(initExploreReveal, 50);
  }

  // --- Tabs ---
  function switchTab(tab) {
    state.currentTab = tab;
    $$('.nav-item').forEach(i => i.classList.toggle('active', i.dataset.tab === tab));

    ['.featured-section', '.categories-section', '.quotes-section', '.favorites-section', '.settings-panel', '.collections-section', '.stats-bar'].forEach(s => {
      const el = $(s); if (el) el.style.display = 'none';
    });
    const exploreEl = $('#exploreSection');
    if (exploreEl) exploreEl.style.display = 'none';

    const show = {
      home: ['.stats-bar', '.featured-section', '.collections-section', '.categories-section', '.quotes-section'],
      explore: [],
      favorites: ['.favorites-section'],
      settings: ['.settings-panel'],
    };

    if (tab === 'explore') renderExplore();
    else if (tab === 'favorites') renderFavs();

    (show[tab] || []).forEach(s => { const el = $(s); if (el) el.style.display = ''; });
    window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' });
  }

  // --- Search ---
  function openSearch() { state.searchActive = true; dom.searchOverlay.classList.add('active'); setTimeout(() => dom.searchInput.focus(), 300); history.pushState({ search: true }, ''); }
  function closeSearch() { state.searchActive = false; dom.searchOverlay.classList.remove('active'); dom.searchInput.value = ''; dom.searchResults.innerHTML = ''; }

  function performSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) { dom.searchResults.innerHTML = ''; return; }
    const results = QUOTES.filter(quote => quote.text.toLowerCase().includes(q) || quote.author.toLowerCase().includes(q));
    if (!results.length) {
      dom.searchResults.innerHTML = `<div class="search-empty"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><p>No quotes found for "${query}"</p></div>`;
      return;
    }
    // Highlight matches
    const esc = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${esc})`, 'gi');
    dom.searchResults.innerHTML = results.map(r => {
      const ht = r.text.replace(re, '<span class="search-highlight">$1</span>');
      const ha = r.author.replace(re, '<span class="search-highlight">$1</span>');
      return `<div class="search-result-item" data-id="${r.id}"><p class="search-result-quote">\u201C${ht}\u201D</p><span class="search-result-author">${ha}</span></div>`;
    }).join('');
  }

  // --- Modal ---
  function openModal(id) {
    const q = QUOTES.find(x => x.id === id); if (!q) return;
    trackView(id);
    dom.modalOverlay.dataset.quoteId = id;
    dom.modalQuote.textContent = `\u201C${q.text}\u201D`;
    dom.modalAuthor.textContent = q.author;
    const cat = CATEGORIES.find(c => c.id === q.category);
    dom.modalCategory.textContent = cat ? cat.name : q.category;
    dom.modalFavorite.classList.toggle('favorited', isFav(id));
    dom.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    history.pushState({ modal: true }, '');
    updateStats();
  }

  function closeModal() { dom.modalOverlay.classList.remove('active'); document.body.style.overflow = ''; }

  // --- Widget Preview ---
  function openWidget(id) {
    const q = QUOTES.find(x => x.id === id); if (!q) return;
    state.widgetQuoteId = id;
    dom.widgetQuote.textContent = `\u201C${q.text}\u201D`;
    dom.widgetAuthor.textContent = q.author;
    dom.widgetPreview.setAttribute('data-style', state.widgetStyle);
    dom.widgetOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeWidget() { dom.widgetOverlay.classList.remove('active'); document.body.style.overflow = ''; }

  // --- Share / Copy ---
  function getShareText(id) { const q = QUOTES.find(x => x.id === id); return q ? `"${q.text}"\n\u2014 ${q.author}` : ''; }
  async function shareQuote(id) {
    const text = getShareText(id);
    if (navigator.share) { try { await navigator.share({ title: 'Widget Quotes', text }); } catch (e) {} }
    else copyClip(text);
  }
  async function copyClip(text) {
    try { await navigator.clipboard.writeText(text); showToast('Copied to clipboard'); }
    catch (e) { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); showToast('Copied to clipboard'); }
  }

  // --- Export ---
  function exportFavs() {
    const favQ = QUOTES.filter(q => state.favorites.includes(q.id));
    if (!favQ.length) { showToast('No favorites to export'); return; }
    const text = favQ.map((q, i) => `${i + 1}. "${q.text}"\n   \u2014 ${q.author}\n`).join('\n');
    const blob = new Blob([`My Favorite Quotes\n${'='.repeat(40)}\n\n${text}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'my-favorite-quotes.txt'; a.click();
    URL.revokeObjectURL(url);
    showToast('Favorites exported');
  }

  // --- Clear ---
  function clearAll() {
    if (!confirm('Clear all data? This removes favorites and preferences.')) return;
    ['wq_favorites','wq_fontSize','wq_theme','wq_accent','wq_viewed','wq_streak','wq_onboarded','wq_reduceMotion'].forEach(k => localStorage.removeItem(k));
    state.favorites = []; state.fontSize = 'medium'; state.quotesViewed = []; state.streak = { count: 0, lastDate: '' };
    initFontSize(); updateAllFavUI(); renderGrid();
    showToast('All data cleared');
  }

  // --- Header scroll ---
  function initScrollEffect() {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => { dom.header.classList.toggle('scrolled', window.scrollY > 10); ticking = false; });
        ticking = true;
      }
    }, { passive: true });
  }

  // --- Swipe gesture for featured card ---
  function initSwipe() {
    let sx = 0, cx = 0, dragging = false;
    dom.featuredCard.addEventListener('touchstart', e => { sx = e.touches[0].clientX; cx = sx; dragging = true; }, { passive: true });
    dom.featuredCard.addEventListener('touchmove', e => {
      if (!dragging) return;
      cx = e.touches[0].clientX;
      const d = Math.max(-80, Math.min(80, cx - sx));
      dom.featuredCard.style.transform = `translateX(${d * 0.3}px) rotate(${d * 0.02}deg)`;
    }, { passive: true });
    dom.featuredCard.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      dom.featuredCard.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      dom.featuredCard.style.transform = '';
      setTimeout(() => { dom.featuredCard.style.transition = ''; }, 300);
      if (Math.abs(cx - sx) > 80) loadRandomFeatured();
    });
  }

  // --- Pull to refresh ---
  function initPullToRefresh() {
    let startY = 0, pulling = false;
    const threshold = 80;
    window.addEventListener('touchstart', e => {
      if (window.scrollY === 0 && state.currentTab === 'home') { startY = e.touches[0].clientY; pulling = true; }
    }, { passive: true });
    window.addEventListener('touchmove', e => {
      if (!pulling) return;
      const dy = e.touches[0].clientY - startY;
      if (dy > 10 && dy < threshold * 2) {
        dom.pullIndicator.classList.add('visible');
        dom.pullIndicator.classList.toggle('ready', dy > threshold);
      }
    }, { passive: true });
    window.addEventListener('touchend', () => {
      if (!pulling) return;
      pulling = false;
      if (dom.pullIndicator.classList.contains('ready')) {
        dom.pullIndicator.classList.remove('ready');
        dom.pullIndicator.classList.add('refreshing');
        setTimeout(() => {
          loadRandomFeatured();
          dom.pullIndicator.classList.remove('visible', 'refreshing');
        }, 600);
      } else {
        dom.pullIndicator.classList.remove('visible', 'ready');
      }
    });
  }

  // --- Hide nav on scroll down ---
  function initNavAutoHide() {
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      dom.bottomNav.classList.toggle('nav-hidden', y > lastY && y > 200);
      lastY = y;
    }, { passive: true });
  }

  // --- Onboarding ---
  function showOnboarding() {
    dom.onboarding.style.display = 'flex';
    state.obSlide = 0;
    updateObDots();
  }

  function nextObSlide() {
    if (state.obSlide < 2) {
      state.obSlide++;
      dom.onboardingSlides.children[state.obSlide].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      updateObDots();
      if (state.obSlide === 2) dom.obNextText.textContent = 'Get Started';
    } else {
      finishOnboarding();
    }
  }

  function updateObDots() {
    dom.obDots.querySelectorAll('.ob-dot').forEach((d, i) => d.classList.toggle('active', i === state.obSlide));
  }

  function finishOnboarding() {
    state.onboarded = true;
    localStorage.setItem('wq_onboarded', 'true');
    dom.onboarding.style.opacity = '0';
    dom.onboarding.style.transition = 'opacity 0.4s';
    setTimeout(() => { dom.onboarding.style.display = 'none'; }, 400);
  }

  // --- Bind Events ---
  function bindEvents() {
    // Onboarding
    dom.obNextBtn.addEventListener('click', nextObSlide);

    // Theme
    dom.themeToggle.addEventListener('click', toggleTheme);
    dom.darkModeToggle.addEventListener('change', e => setTheme(e.target.checked ? 'dark' : 'light'));

    // Accent colors
    dom.colorPicker.addEventListener('click', e => {
      const dot = e.target.closest('.color-dot');
      if (dot) { setAccent(dot.dataset.accent); haptic(); }
    });

    // Reduce motion
    dom.reduceMotionToggle.addEventListener('change', e => {
      state.reduceMotion = e.target.checked;
      localStorage.setItem('wq_reduceMotion', state.reduceMotion);
      document.documentElement.setAttribute('data-reduce-motion', state.reduceMotion);
    });

    // Featured actions
    dom.favoriteBtn.addEventListener('click', () => {
      toggleFav(state.dailyQuoteId);
      dom.favoriteBtn.classList.add('heart-pop');
      setTimeout(() => dom.favoriteBtn.classList.remove('heart-pop'), 400);
    });
    dom.shareBtn.addEventListener('click', () => shareQuote(state.dailyQuoteId));
    dom.copyBtn.addEventListener('click', () => copyClip(getShareText(state.dailyQuoteId)));
    dom.widgetBtn.addEventListener('click', () => openWidget(state.dailyQuoteId));
    dom.refreshBtn.addEventListener('click', loadRandomFeatured);

    // Collections
    dom.collectionsScroll.addEventListener('click', e => {
      const card = e.target.closest('.collection-card');
      if (!card) return;
      const col = COLLECTIONS.find(c => c.id === card.dataset.collection);
      if (!col) return;
      // Show first quote from collection
      const firstId = col.quoteIds[0];
      const q = QUOTES.find(x => x.id === firstId);
      if (q) { renderFeatured(q); showToast(`${col.name} collection`); }
    });

    // Category chips
    dom.categoryChips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { setCategory(c.dataset.category); haptic(); } });

    // Shuffle
    dom.shuffleBtn.addEventListener('click', () => { renderGrid(true); showToast('Quotes shuffled'); haptic(); });

    // Grid clicks
    dom.quotesGrid.addEventListener('click', e => {
      const fb = e.target.closest('.quote-card-fav');
      if (fb) { e.stopPropagation(); toggleFav(parseInt(fb.dataset.id)); fb.classList.add('heart-pop'); setTimeout(() => fb.classList.remove('heart-pop'), 400); return; }
      const card = e.target.closest('.quote-card');
      if (card) openModal(parseInt(card.dataset.id));
    });

    // Favorites
    dom.favoritesList.addEventListener('click', e => {
      const rb = e.target.closest('.favorite-remove');
      if (rb) { e.stopPropagation(); toggleFav(parseInt(rb.dataset.id)); return; }
      const item = e.target.closest('.favorite-item');
      if (item) openModal(parseInt(item.dataset.id));
    });

    // Nav
    $$('.nav-item').forEach(i => i.addEventListener('click', () => { switchTab(i.dataset.tab); haptic(); }));

    // Search
    dom.searchBtn.addEventListener('click', openSearch);
    dom.searchClose.addEventListener('click', closeSearch);
    dom.searchInput.addEventListener('input', e => performSearch(e.target.value));
    dom.searchResults.addEventListener('click', e => { const i = e.target.closest('.search-result-item'); if (i) { closeSearch(); openModal(parseInt(i.dataset.id)); } });

    // Modal
    dom.modalClose.addEventListener('click', closeModal);
    dom.modalOverlay.addEventListener('click', e => { if (e.target === dom.modalOverlay) closeModal(); });
    dom.modalFavorite.addEventListener('click', () => {
      const id = parseInt(dom.modalOverlay.dataset.quoteId);
      toggleFav(id); dom.modalFavorite.classList.add('heart-pop');
      setTimeout(() => dom.modalFavorite.classList.remove('heart-pop'), 400);
    });
    dom.modalWidget.addEventListener('click', () => { closeModal(); setTimeout(() => openWidget(parseInt(dom.modalOverlay.dataset.quoteId)), 300); });
    dom.modalShare.addEventListener('click', () => shareQuote(parseInt(dom.modalOverlay.dataset.quoteId)));
    dom.modalCopy.addEventListener('click', () => copyClip(getShareText(parseInt(dom.modalOverlay.dataset.quoteId))));

    // Widget
    dom.widgetClose.addEventListener('click', closeWidget);
    dom.widgetOverlay.addEventListener('click', e => { if (e.target === dom.widgetOverlay) closeWidget(); });
    dom.widgetStyles.addEventListener('click', e => {
      const btn = e.target.closest('.widget-style-btn');
      if (!btn) return;
      state.widgetStyle = btn.dataset.style;
      dom.widgetStyles.querySelectorAll('.widget-style-btn').forEach(b => b.classList.toggle('active', b === btn));
      dom.widgetPreview.setAttribute('data-style', state.widgetStyle);
      haptic();
    });

    // Font size
    dom.fontDecrease.addEventListener('click', () => { const i = sizeIdx(); if (i > 0) applySize(i - 1); });
    dom.fontIncrease.addEventListener('click', () => { const i = sizeIdx(); if (i < SIZES.length - 1) applySize(i + 1); });

    // Settings
    dom.exportFavorites.addEventListener('click', exportFavs);
    dom.clearData.addEventListener('click', clearAll);

    // Keyboard
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (state.searchActive) closeSearch();
        else if (dom.widgetOverlay.classList.contains('active')) closeWidget();
        else if (dom.modalOverlay.classList.contains('active')) closeModal();
      }
    });

    // Android back
    window.addEventListener('popstate', () => {
      if (state.searchActive) closeSearch();
      else if (dom.widgetOverlay.classList.contains('active')) closeWidget();
      else if (dom.modalOverlay.classList.contains('active')) closeModal();
      else if (state.currentTab !== 'home') switchTab('home');
    });
  }

  // --- Init ---
  function init() {
    cacheDom();

    // Onboarding check
    if (!state.onboarded) showOnboarding();

    // Splash
    setTimeout(() => {
      dom.splash.classList.add('hidden');
      dom.app.classList.add('visible');
      setTimeout(() => { dom.splash.style.display = 'none'; }, 600);
    }, state.onboarded ? 1400 : 200);

    // Greeting & date
    dom.greeting.textContent = getGreeting();
    dom.dateDisplay.textContent = formatDate();

    // Theme & accent
    initTheme();
    setAccent(state.accent);
    initFontSize();
    initReduceMotion();

    // Streak
    updateStreak();
    renderStreak();

    // Render
    renderFeatured();
    renderCollections();
    renderCategories();
    renderGrid();
    updateAllFavUI();
    updateStats();

    // Events & gestures
    bindEvents();
    initScrollEffect();
    initSwipe();
    initPullToRefresh();
    initNavAutoHide();

    history.pushState(null, '', '');
  }

  // SW
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }

  // System theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (state.theme === 'auto') setTheme(e.matches ? 'dark' : 'light');
  });

  // Start
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
