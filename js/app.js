// ============================================
// Widget Quotes — Main Application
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
    dailyQuoteId: null,
    displayedQuotes: [],
    searchActive: false,
  };

  // --- DOM References ---
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const dom = {
    splash: $('#splash'),
    app: $('#app'),
    dateDisplay: $('#dateDisplay'),
    featuredCard: $('#featuredCard'),
    featuredQuote: $('#featuredQuote'),
    featuredAuthor: $('#featuredAuthor'),
    favoriteBtn: $('#favoriteBtn'),
    shareBtn: $('#shareBtn'),
    copyBtn: $('#copyBtn'),
    refreshBtn: $('#refreshBtn'),
    categoryChips: $('#categoryChips'),
    quotesGrid: $('#quotesGrid'),
    quotesTitle: $('#quotesTitle'),
    shuffleBtn: $('#shuffleBtn'),
    favoritesSection: $('#favoritesSection'),
    favoritesList: $('#favoritesList'),
    favCount: $('#favCount'),
    navFavBadge: $('#navFavBadge'),
    themeToggle: $('#themeToggle'),
    darkModeToggle: $('#darkModeToggle'),
    settingsPanel: $('#settingsPanel'),
    searchBtn: $('#searchBtn'),
    searchOverlay: $('#searchOverlay'),
    searchInput: $('#searchInput'),
    searchClose: $('#searchClose'),
    searchResults: $('#searchResults'),
    fontDecrease: $('#fontDecrease'),
    fontIncrease: $('#fontIncrease'),
    fontSizeValue: $('#fontSizeValue'),
    exportFavorites: $('#exportFavorites'),
    clearData: $('#clearData'),
    toast: $('#toast'),
    modalOverlay: $('#modalOverlay'),
    modalQuote: $('#modalQuote'),
    modalAuthor: $('#modalAuthor'),
    modalCategory: $('#modalCategory'),
    modalClose: $('#modalClose'),
    modalFavorite: $('#modalFavorite'),
    modalShare: $('#modalShare'),
    modalCopy: $('#modalCopy'),
  };

  // --- Utilities ---
  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    return Math.floor(diff / 86400000);
  }

  function formatDate() {
    const d = new Date();
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  }

  function isFavorite(quoteId) {
    return state.favorites.includes(quoteId);
  }

  function saveFavorites() {
    localStorage.setItem('wq_favorites', JSON.stringify(state.favorites));
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(dom.toast._timeout);
    dom.toast._timeout = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2200);
  }

  // --- Theme ---
  function initTheme() {
    const saved = state.theme;
    if (saved === 'dark') {
      setTheme('dark');
    } else if (saved === 'light') {
      setTheme('light');
    } else {
      // Auto: follow system
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    localStorage.setItem('wq_theme', theme);

    // Update toggle
    if (dom.darkModeToggle) {
      dom.darkModeToggle.checked = theme === 'dark';
    }

    // Update meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]:not([media])') ||
                      document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#141218' : '#fef7ff');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  }

  // --- Font Size ---
  const FONT_SIZES = [
    { label: 'Small', scale: 0.85 },
    { label: 'Medium', scale: 1 },
    { label: 'Large', scale: 1.15 },
    { label: 'X-Large', scale: 1.3 },
  ];

  function initFontSize() {
    const idx = FONT_SIZES.findIndex(f => f.label.toLowerCase() === state.fontSize.toLowerCase());
    applyFontSize(idx >= 0 ? idx : 1);
  }

  function applyFontSize(idx) {
    const size = FONT_SIZES[idx];
    state.fontSize = size.label.toLowerCase();
    localStorage.setItem('wq_fontSize', state.fontSize);
    document.documentElement.style.setProperty('--font-scale', size.scale);
    if (dom.fontSizeValue) dom.fontSizeValue.textContent = size.label;
  }

  function getCurrentFontSizeIdx() {
    return FONT_SIZES.findIndex(f => f.label.toLowerCase() === state.fontSize.toLowerCase());
  }

  // --- Daily Quote (deterministic per day) ---
  function getDailyQuote() {
    const day = getDayOfYear();
    const idx = day % QUOTES.length;
    return QUOTES[idx];
  }

  // --- Featured Card ---
  function renderFeaturedQuote(quote) {
    if (!quote) quote = getDailyQuote();
    state.dailyQuoteId = quote.id;

    // Animate gradient
    const gradIdx = quote.id % FEATURED_GRADIENTS.length;
    const gradient = dom.featuredCard.querySelector('.featured-gradient');
    gradient.style.background = FEATURED_GRADIENTS[gradIdx];

    dom.featuredQuote.textContent = `\u201C${quote.text}\u201D`;
    dom.featuredAuthor.textContent = quote.author;

    // Update favorite button state
    updateFeaturedFavBtn();

    // Animate card
    dom.featuredCard.style.animation = 'none';
    dom.featuredCard.offsetHeight; // reflow
    dom.featuredCard.style.animation = '';
  }

  function updateFeaturedFavBtn() {
    const fav = isFavorite(state.dailyQuoteId);
    dom.favoriteBtn.classList.toggle('favorited', fav);
  }

  // --- Categories ---
  function renderCategories() {
    dom.categoryChips.innerHTML = CATEGORIES.map(cat => `
      <button class="chip ${cat.id === state.activeCategory ? 'active' : ''}"
              data-category="${cat.id}">
        <span class="chip-icon">${cat.icon}</span>
        ${cat.name}
      </button>
    `).join('');
  }

  function setCategory(catId) {
    state.activeCategory = catId;

    // Update chip states
    dom.categoryChips.querySelectorAll('.chip').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.category === catId);
    });

    // Update title
    const cat = CATEGORIES.find(c => c.id === catId);
    dom.quotesTitle.textContent = catId === 'all' ? 'All Quotes' : `${cat.name} Quotes`;

    renderQuotesGrid();
  }

  // --- Quotes Grid ---
  function getFilteredQuotes() {
    if (state.activeCategory === 'all') return QUOTES;
    return QUOTES.filter(q => q.category === state.activeCategory);
  }

  function renderQuotesGrid(shuffle = false) {
    let quotes = getFilteredQuotes();
    if (shuffle) quotes = shuffleArray(quotes);
    state.displayedQuotes = quotes;

    dom.quotesGrid.innerHTML = quotes.map((quote, i) => {
      const colorIdx = i % CARD_COLORS.length;
      const favClass = isFavorite(quote.id) ? 'favorited' : '';
      return `
        <div class="quote-card" data-id="${quote.id}" data-color="${CARD_COLORS[colorIdx]}"
             style="animation-delay: ${Math.min(i * 0.05, 0.4)}s">
          <p class="quote-card-text">\u201C${quote.text}\u201D</p>
          <div class="quote-card-footer">
            <span class="quote-card-author">${quote.author}</span>
            <button class="quote-card-fav ${favClass}" data-id="${quote.id}" aria-label="Favorite">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  // --- Favorites ---
  function toggleFavorite(quoteId) {
    const idx = state.favorites.indexOf(quoteId);
    if (idx > -1) {
      state.favorites.splice(idx, 1);
      showToast('Removed from favorites');
    } else {
      state.favorites.push(quoteId);
      showToast('Added to favorites');
    }
    saveFavorites();
    updateAllFavStates();
  }

  function updateAllFavStates() {
    // Featured
    updateFeaturedFavBtn();

    // Grid cards
    dom.quotesGrid.querySelectorAll('.quote-card-fav').forEach(btn => {
      const id = parseInt(btn.dataset.id);
      btn.classList.toggle('favorited', isFavorite(id));
    });

    // Badge
    const count = state.favorites.length;
    if (dom.navFavBadge) {
      dom.navFavBadge.style.display = count > 0 ? 'flex' : 'none';
      dom.navFavBadge.textContent = count;
    }
    if (dom.favCount) {
      dom.favCount.textContent = count;
    }

    // Re-render favorites list if visible
    if (state.currentTab === 'favorites') {
      renderFavorites();
    }

    // Modal favorite button
    if (dom.modalOverlay.classList.contains('active')) {
      const modalId = parseInt(dom.modalOverlay.dataset.quoteId);
      dom.modalFavorite.classList.toggle('favorited', isFavorite(modalId));
    }
  }

  function renderFavorites() {
    const favQuotes = QUOTES.filter(q => state.favorites.includes(q.id));

    if (favQuotes.length === 0) {
      dom.favoritesList.innerHTML = `
        <div class="favorites-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <p>No favorites yet.<br>Tap the heart on any quote to save it here.</p>
        </div>
      `;
      return;
    }

    dom.favoritesList.innerHTML = favQuotes.map((q, i) => `
      <div class="favorite-item" style="animation-delay: ${i * 0.05}s" data-id="${q.id}">
        <div class="favorite-item-content">
          <p class="favorite-item-quote">\u201C${q.text}\u201D</p>
          <span class="favorite-item-author">${q.author}</span>
        </div>
        <button class="favorite-remove" data-id="${q.id}" aria-label="Remove">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
    `).join('');
  }

  // --- Explore Tab ---
  function renderExplore() {
    const container = dom.quotesGrid.parentElement;
    // Check if explore content already exists
    let exploreEl = document.querySelector('.explore-section');
    if (exploreEl) {
      exploreEl.style.display = '';
      return;
    }

    exploreEl = document.createElement('section');
    exploreEl.className = 'explore-section';
    exploreEl.id = 'exploreSection';

    const categoryCards = CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => {
      const count = QUOTES.filter(q => q.category === cat.id).length;
      return `
        <div class="explore-category-card" data-category="${cat.id}" style="animation-delay: ${i * 0.05}s">
          <div class="explore-cat-icon" style="background: ${cat.color}15; color: ${cat.color};">
            ${cat.icon}
          </div>
          <div class="explore-cat-info">
            <div class="explore-cat-name">${cat.name}</div>
            <div class="explore-cat-count">${count} quotes</div>
          </div>
          <div class="explore-cat-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      `;
    }).join('');

    exploreEl.innerHTML = `
      <div class="explore-hero">
        <h2 class="explore-hero-text">Discover quotes that speak to you</h2>
        <p class="explore-hero-sub">Browse ${QUOTES.length} quotes across ${CATEGORIES.length - 1} categories</p>
      </div>
      ${categoryCards}
    `;

    container.parentElement.insertBefore(exploreEl, container.parentElement.querySelector('.quotes-section'));

    // Add click handlers
    exploreEl.querySelectorAll('.explore-category-card').forEach(card => {
      card.addEventListener('click', () => {
        const catId = card.dataset.category;
        switchTab('home');
        setTimeout(() => setCategory(catId), 100);
      });
    });
  }

  // --- Tabs ---
  function switchTab(tab) {
    state.currentTab = tab;

    // Update nav
    $$('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.tab === tab);
    });

    // Sections visibility
    const sections = {
      home: ['.featured-section', '.categories-section', '.quotes-section'],
      explore: [],
      favorites: ['.favorites-section'],
      settings: ['.settings-panel'],
    };

    // Hide all
    ['.featured-section', '.categories-section', '.quotes-section', '.favorites-section', '.settings-panel'].forEach(sel => {
      const el = $(sel);
      if (el) el.style.display = 'none';
    });

    const exploreEl = $('#exploreSection');
    if (exploreEl) exploreEl.style.display = 'none';

    // Show relevant
    if (tab === 'explore') {
      renderExplore();
    } else if (tab === 'favorites') {
      renderFavorites();
    }

    (sections[tab] || []).forEach(sel => {
      const el = $(sel);
      if (el) el.style.display = '';
    });

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- Search ---
  function openSearch() {
    state.searchActive = true;
    dom.searchOverlay.classList.add('active');
    setTimeout(() => dom.searchInput.focus(), 300);
  }

  function closeSearch() {
    state.searchActive = false;
    dom.searchOverlay.classList.remove('active');
    dom.searchInput.value = '';
    dom.searchResults.innerHTML = '';
  }

  function performSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      dom.searchResults.innerHTML = '';
      return;
    }

    const results = QUOTES.filter(quote =>
      quote.text.toLowerCase().includes(q) ||
      quote.author.toLowerCase().includes(q)
    );

    if (results.length === 0) {
      dom.searchResults.innerHTML = `
        <div class="search-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <p>No quotes found for "${query}"</p>
        </div>
      `;
      return;
    }

    dom.searchResults.innerHTML = results.map(q => `
      <div class="search-result-item" data-id="${q.id}">
        <p class="search-result-quote">\u201C${q.text}\u201D</p>
        <span class="search-result-author">${q.author}</span>
      </div>
    `).join('');
  }

  // --- Modal ---
  function openModal(quoteId) {
    const quote = QUOTES.find(q => q.id === quoteId);
    if (!quote) return;

    dom.modalOverlay.dataset.quoteId = quoteId;
    dom.modalQuote.textContent = `\u201C${quote.text}\u201D`;
    dom.modalAuthor.textContent = quote.author;

    const cat = CATEGORIES.find(c => c.id === quote.category);
    dom.modalCategory.textContent = cat ? cat.name : quote.category;

    dom.modalFavorite.classList.toggle('favorited', isFavorite(quoteId));

    dom.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    dom.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // --- Share / Copy ---
  function getShareText(quoteId) {
    const quote = QUOTES.find(q => q.id === quoteId);
    if (!quote) return '';
    return `"${quote.text}"\n\u2014 ${quote.author}`;
  }

  async function shareQuote(quoteId) {
    const text = getShareText(quoteId);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Widget Quotes', text });
      } catch (e) {
        // User cancelled or error
      }
    } else {
      copyToClipboard(text);
    }
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied to clipboard');
    } catch (e) {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('Copied to clipboard');
    }
  }

  // --- Export Favorites ---
  function exportFavoritesAsText() {
    const favQuotes = QUOTES.filter(q => state.favorites.includes(q.id));
    if (favQuotes.length === 0) {
      showToast('No favorites to export');
      return;
    }

    const text = favQuotes.map((q, i) =>
      `${i + 1}. "${q.text}"\n   \u2014 ${q.author}\n`
    ).join('\n');

    const blob = new Blob([`My Favorite Quotes\n${'='.repeat(40)}\n\n${text}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-favorite-quotes.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Favorites exported');
  }

  // --- Clear Data ---
  function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This will remove your favorites and preferences.')) {
      localStorage.removeItem('wq_favorites');
      localStorage.removeItem('wq_fontSize');
      localStorage.removeItem('wq_theme');
      state.favorites = [];
      state.fontSize = 'medium';
      initFontSize();
      updateAllFavStates();
      renderQuotesGrid();
      showToast('All data cleared');
    }
  }

  // --- Header Scroll Effect ---
  function initScrollEffect() {
    const header = $('.header');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // --- Swipe Gesture for Featured Card ---
  function initSwipeGesture() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    dom.featuredCard.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    dom.featuredCard.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
      const diff = currentX - startX;
      const clampedDiff = Math.max(-80, Math.min(80, diff));
      dom.featuredCard.style.transform = `translateX(${clampedDiff * 0.3}px) rotate(${clampedDiff * 0.02}deg)`;
    }, { passive: true });

    dom.featuredCard.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      const diff = currentX - startX;

      dom.featuredCard.style.transition = 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      dom.featuredCard.style.transform = '';

      setTimeout(() => {
        dom.featuredCard.style.transition = '';
      }, 300);

      if (Math.abs(diff) > 80) {
        // Swipe detected — show new quote
        loadRandomFeatured();
      }
    });
  }

  function loadRandomFeatured() {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    renderFeaturedQuote(randomQuote);
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Theme toggle (header)
    dom.themeToggle.addEventListener('click', toggleTheme);

    // Theme toggle (settings)
    dom.darkModeToggle.addEventListener('change', (e) => {
      setTheme(e.target.checked ? 'dark' : 'light');
    });

    // Featured actions
    dom.favoriteBtn.addEventListener('click', () => {
      toggleFavorite(state.dailyQuoteId);
      dom.favoriteBtn.classList.add('heart-pop');
      setTimeout(() => dom.favoriteBtn.classList.remove('heart-pop'), 400);
    });

    dom.shareBtn.addEventListener('click', () => shareQuote(state.dailyQuoteId));
    dom.copyBtn.addEventListener('click', () => {
      copyToClipboard(getShareText(state.dailyQuoteId));
    });

    dom.refreshBtn.addEventListener('click', () => {
      loadRandomFeatured();
    });

    // Category chips
    dom.categoryChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (chip) setCategory(chip.dataset.category);
    });

    // Shuffle
    dom.shuffleBtn.addEventListener('click', () => {
      renderQuotesGrid(true);
      showToast('Quotes shuffled');
    });

    // Quotes grid delegation
    dom.quotesGrid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('.quote-card-fav');
      if (favBtn) {
        e.stopPropagation();
        const id = parseInt(favBtn.dataset.id);
        toggleFavorite(id);
        favBtn.classList.add('heart-pop');
        setTimeout(() => favBtn.classList.remove('heart-pop'), 400);
        return;
      }

      const card = e.target.closest('.quote-card');
      if (card) {
        openModal(parseInt(card.dataset.id));
      }
    });

    // Favorites list delegation
    dom.favoritesList.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('.favorite-remove');
      if (removeBtn) {
        e.stopPropagation();
        const id = parseInt(removeBtn.dataset.id);
        toggleFavorite(id);
        return;
      }

      const item = e.target.closest('.favorite-item');
      if (item) {
        openModal(parseInt(item.dataset.id));
      }
    });

    // Bottom nav
    $$('.nav-item').forEach(item => {
      item.addEventListener('click', () => switchTab(item.dataset.tab));
    });

    // Search
    dom.searchBtn.addEventListener('click', openSearch);
    dom.searchClose.addEventListener('click', closeSearch);
    dom.searchInput.addEventListener('input', (e) => performSearch(e.target.value));

    dom.searchResults.addEventListener('click', (e) => {
      const item = e.target.closest('.search-result-item');
      if (item) {
        closeSearch();
        openModal(parseInt(item.dataset.id));
      }
    });

    // Modal
    dom.modalClose.addEventListener('click', closeModal);
    dom.modalOverlay.addEventListener('click', (e) => {
      if (e.target === dom.modalOverlay) closeModal();
    });

    dom.modalFavorite.addEventListener('click', () => {
      const id = parseInt(dom.modalOverlay.dataset.quoteId);
      toggleFavorite(id);
      dom.modalFavorite.classList.add('heart-pop');
      setTimeout(() => dom.modalFavorite.classList.remove('heart-pop'), 400);
    });

    dom.modalShare.addEventListener('click', () => {
      const id = parseInt(dom.modalOverlay.dataset.quoteId);
      shareQuote(id);
    });

    dom.modalCopy.addEventListener('click', () => {
      const id = parseInt(dom.modalOverlay.dataset.quoteId);
      copyToClipboard(getShareText(id));
    });

    // Font size
    dom.fontDecrease.addEventListener('click', () => {
      const idx = getCurrentFontSizeIdx();
      if (idx > 0) applyFontSize(idx - 1);
    });

    dom.fontIncrease.addEventListener('click', () => {
      const idx = getCurrentFontSizeIdx();
      if (idx < FONT_SIZES.length - 1) applyFontSize(idx + 1);
    });

    // Export / Clear
    dom.exportFavorites.addEventListener('click', exportFavoritesAsText);
    dom.clearData.addEventListener('click', clearAllData);

    // Back button / Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.searchActive) closeSearch();
        else if (dom.modalOverlay.classList.contains('active')) closeModal();
      }
    });

    // Handle Android back button (popstate)
    window.addEventListener('popstate', () => {
      if (state.searchActive) {
        closeSearch();
      } else if (dom.modalOverlay.classList.contains('active')) {
        closeModal();
      } else if (state.currentTab !== 'home') {
        switchTab('home');
      }
    });
  }

  // --- Initialize ---
  function init() {
    // Show splash, then reveal app
    setTimeout(() => {
      dom.splash.classList.add('hidden');
      dom.app.classList.add('visible');

      setTimeout(() => {
        dom.splash.style.display = 'none';
      }, 500);
    }, 1200);

    // Set date
    dom.dateDisplay.textContent = formatDate();

    // Theme
    initTheme();

    // Font size
    initFontSize();

    // Render
    renderFeaturedQuote();
    renderCategories();
    renderQuotesGrid();
    updateAllFavStates();

    // Bind events
    bindEvents();

    // Scroll effect
    initScrollEffect();

    // Swipe
    initSwipeGesture();

    // Push state for back button handling
    history.pushState(null, '', '');
  }

  // --- Service Worker Registration ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  // --- Listen for system theme changes ---
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (state.theme === 'auto') {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });

  // --- Start ---
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
