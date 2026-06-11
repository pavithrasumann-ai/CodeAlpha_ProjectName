/* ═══════════════════════════════════════════════════════════════
   TRAVEL EXPLORER — Professional Application Logic
   ═══════════════════════════════════════════════════════════════ */

'use strict';

// ────────────────────────── IMAGE DATA ──────────────────────────
const INITIAL_IMAGES = [
    {
        id: 1,
        title: 'Lake Braies',
        country: 'Italy',
        category: 'nature',
        description: 'A stunning emerald lake cradled by the Dolomite mountains — one of Italy\'s most iconic alpine destinations.',
        image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80',
        favorite: true,
    },
    {
        id: 2,
        title: 'Waterfall',
        country: 'Iceland',
        category: 'nature',
        description: 'A dramatic cascade plunging through ancient basalt cliffs — Iceland\'s raw, untamed beauty at its finest.',
        image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 3,
        title: 'Maldives Beach',
        country: 'Maldives',
        category: 'beaches',
        description: 'Crystal-clear turquoise lagoons meeting pristine white sand beneath swaying coconut palms at golden hour.',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 4,
        title: 'Mount Everest',
        country: 'Nepal',
        category: 'mountains',
        description: 'Earth\'s highest peak at 8,849 m, rising above the clouds in the heart of the Himalayas — the ultimate summit.',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 5,
        title: 'Dubai City',
        country: 'UAE',
        category: 'cities',
        description: 'A glittering metropolis of futuristic towers, luxury experiences, and vibrant nightlife rising from the desert.',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 6,
        title: 'Green Valley',
        country: 'Sri Lanka',
        category: 'nature',
        description: 'Rolling emerald tea plantations stretching across misty highlands — a tranquil paradise of endless green.',
        image: 'https://images.unsplash.com/photo-1586016413664-864c0dd76f53?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
];

const EXTRA_IMAGES = [
    {
        id: 7,
        title: 'Santorini',
        country: 'Greece',
        category: 'beaches',
        description: 'Iconic white-washed architecture perched on volcanic cliffs overlooking the deep blue Aegean Sea at sunset.',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 8,
        title: 'Bali Temple',
        country: 'Indonesia',
        category: 'nature',
        description: 'Ancient Hindu temples surrounded by tropical jungle and terraced rice paddies on the mystical Island of Gods.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 9,
        title: 'Northern Lights',
        country: 'Norway',
        category: 'nature',
        description: 'The aurora borealis dancing across the Arctic sky in vivid ribbons of emerald, violet, and cobalt blue.',
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 10,
        title: 'Machu Picchu',
        country: 'Peru',
        category: 'mountains',
        description: 'The legendary 15th-century Incan citadel set high in the Andes — a wonder of the ancient world.',
        image: 'https://images.unsplash.com/photo-1587595431973-160d0d163571?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 11,
        title: 'Taj Mahal',
        country: 'India',
        category: 'cities',
        description: 'A timeless monument of love — the ivory-white marble mausoleum gleaming on the banks of the river Yamuna.',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
    {
        id: 12,
        title: 'Great Wall',
        country: 'China',
        category: 'mountains',
        description: 'One of humanity\'s greatest achievements, winding through mountains and valleys for thousands of miles.',
        image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=900&q=80',
        favorite: false,
    },
];


// ────────────────────────── APPLICATION STATE ──────────────────────────
const state = {
    allImages:       [...INITIAL_IMAGES],
    filteredImages:  [...INITIAL_IMAGES],
    selectedIndex:   0,
    activeCategory:  'all',
    hasLoadedMore:   false,
    isSlideshow:     false,
    slideshowTimer:  null,
    zoomLevel:       1,
    previewOpen:     false,
};


// ────────────────────────── DOM CACHE ──────────────────────────
const dom = {
    galleryGrid:    document.getElementById('gallery-grid'),
    previewPanel:   document.getElementById('preview-panel'),
    previewImage:   document.getElementById('preview-image'),
    previewTitle:   document.getElementById('preview-title'),
    previewDesc:    document.getElementById('preview-description'),
    previewCounter: document.getElementById('preview-counter'),
    previewThumbs:  document.getElementById('preview-thumbs'),
    previewFavBtn:  document.getElementById('preview-fav-btn'),
    previewClose:   document.getElementById('preview-close'),
    previewPrev:    document.getElementById('preview-prev'),
    previewNext:    document.getElementById('preview-next'),
    overlay:        document.getElementById('overlay-backdrop'),
    searchInput:    document.getElementById('search-input'),
    searchClear:    document.getElementById('search-clear'),
    loadMoreBtn:    document.getElementById('btn-load-more'),
    loadMoreWrap:   document.getElementById('load-more-wrap'),
    gallerySection: document.getElementById('gallery-section'),
    themeToggle:    document.getElementById('theme-toggle'),
    hamburger:      document.getElementById('hamburger'),
    navMenu:        document.getElementById('nav-menu'),
    favBadge:       document.getElementById('fav-count'),
    ctrlPlay:       document.getElementById('ctrl-play'),
    ctrlZoomIn:     document.getElementById('ctrl-zoom-in'),
    ctrlZoomOut:    document.getElementById('ctrl-zoom-out'),
};


// ═══════════════════════════════════════════════════════════════
// GALLERY RENDERING
// ═══════════════════════════════════════════════════════════════
function renderGallery(images) {
    if (!images.length) {
        dom.galleryGrid.innerHTML = `
            <div class="no-results" role="status">
                <div class="no-results__icon">🔍</div>
                <p class="no-results__text">No photos match your search</p>
                <p class="no-results__hint">Try a different keyword or category</p>
            </div>`;
        return;
    }

    dom.galleryGrid.innerHTML = images.map((img, i) => {
        const heightClass = i < 3 ? 'row-tall' : 'row-short';
        const isSelected  = img.id === state.filteredImages[state.selectedIndex]?.id;
        const isFav       = img.favorite;

        return `
        <article class="gallery-card ${heightClass} ${isSelected ? 'selected' : ''}"
                 data-id="${img.id}" data-index="${i}" role="listitem"
                 style="animation-delay:${(0.04 * (i + 1)).toFixed(2)}s"
                 tabindex="0" aria-label="${img.title}, ${img.country}">
            <img class="gallery-card__img" src="${img.image}" alt="${img.title}, ${img.country}" loading="lazy">
            <button class="card-fav ${isFav ? 'active' : ''}" data-id="${img.id}" aria-label="Favorite ${img.title}">
                <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <div class="card-info">
                <h3 class="card-info__title">${img.title}</h3>
                <p class="card-info__loc"><i class="fa-solid fa-location-dot"></i> ${img.country}</p>
            </div>
        </article>`;
    }).join('');

    bindCardEvents();
}

function bindCardEvents() {
    dom.galleryGrid.querySelectorAll('.gallery-card').forEach(card => {
        // Click → preview
        card.addEventListener('click', e => {
            if (e.target.closest('.card-fav')) return;
            openPreview(parseInt(card.dataset.index, 10));
        });
        // Enter key
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                openPreview(parseInt(card.dataset.index, 10));
            }
        });
    });

    dom.galleryGrid.querySelectorAll('.card-fav').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id, 10);
            toggleFavorite(id);
            // Micro-animation
            btn.classList.remove('pop');
            void btn.offsetWidth; // force reflow
            btn.classList.add('pop');
        });
    });
}


// ═══════════════════════════════════════════════════════════════
// PREVIEW PANEL
// ═══════════════════════════════════════════════════════════════
function openPreview(index) {
    state.selectedIndex = index;
    const img = state.filteredImages[index];
    if (!img) return;

    state.previewOpen = true;

    // Fade-swap image
    dom.previewImage.classList.add('fade');
    setTimeout(() => {
        dom.previewImage.src = img.image;
        dom.previewImage.alt = `${img.title}, ${img.country}`;
        dom.previewImage.classList.remove('fade');
    }, 220);

    // Reset zoom
    state.zoomLevel = 1;
    dom.previewImage.style.transform = '';

    dom.previewTitle.textContent = `${img.title}, ${img.country}`;
    dom.previewDesc.textContent  = img.description;
    dom.previewCounter.textContent = `${index + 1} / ${state.filteredImages.length}`;
    dom.previewFavBtn.classList.toggle('active', img.favorite);

    renderThumbnails();
    highlightCard(img.id);
    showPanel();
}

function closePreview() {
    state.previewOpen = false;
    stopSlideshow();
    dom.previewPanel.classList.add('hidden');
    dom.previewPanel.classList.remove('visible');
    dom.overlay.classList.remove('active');
    deselectCards();
}

function navigatePreview(dir) {
    let idx = state.selectedIndex + dir;
    if (idx < 0) idx = state.filteredImages.length - 1;
    if (idx >= state.filteredImages.length) idx = 0;
    openPreview(idx);
}

function showPanel() {
    dom.previewPanel.classList.remove('hidden');
    dom.previewPanel.classList.add('visible');
    if (window.innerWidth <= 1024) {
        dom.overlay.classList.add('active');
    }
}

function highlightCard(id) {
    dom.galleryGrid.querySelectorAll('.gallery-card').forEach(c => {
        c.classList.toggle('selected', parseInt(c.dataset.id, 10) === id);
    });
}
function deselectCards() {
    dom.galleryGrid.querySelectorAll('.gallery-card.selected').forEach(c => c.classList.remove('selected'));
}

function renderThumbnails() {
    dom.previewThumbs.innerHTML = state.filteredImages.map((img, i) => `
        <div class="thumb ${i === state.selectedIndex ? 'active' : ''}" data-index="${i}">
            <img src="${img.image}" alt="${img.title}" loading="lazy">
        </div>`).join('');

    dom.previewThumbs.querySelectorAll('.thumb').forEach(th => {
        th.addEventListener('click', () => openPreview(parseInt(th.dataset.index, 10)));
    });

    // Scroll active into view
    const active = dom.previewThumbs.querySelector('.thumb.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}


// ═══════════════════════════════════════════════════════════════
// SLIDESHOW
// ═══════════════════════════════════════════════════════════════
function toggleSlideshow() {
    state.isSlideshow ? stopSlideshow() : startSlideshow();
}
function startSlideshow() {
    state.isSlideshow = true;
    dom.ctrlPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
    state.slideshowTimer = setInterval(() => navigatePreview(1), 3500);
}
function stopSlideshow() {
    state.isSlideshow = false;
    dom.ctrlPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
}


// ═══════════════════════════════════════════════════════════════
// FAVORITES
// ═══════════════════════════════════════════════════════════════
function toggleFavorite(id) {
    [state.allImages, EXTRA_IMAGES, INITIAL_IMAGES].forEach(arr => {
        const item = arr.find(x => x.id === id);
        if (item) item.favorite = !item.favorite;
    });

    applyFilters();
    updateFavBadge();

    const current = state.filteredImages[state.selectedIndex];
    if (current?.id === id) {
        dom.previewFavBtn.classList.toggle('active', current.favorite);
    }
}

function updateFavBadge() {
    const count = state.allImages.filter(x => x.favorite).length;
    dom.favBadge.textContent = count;
    dom.favBadge.classList.remove('bump');
    void dom.favBadge.offsetWidth;
    dom.favBadge.classList.add('bump');
}


// ═══════════════════════════════════════════════════════════════
// SEARCH & FILTER
// ═══════════════════════════════════════════════════════════════
function applyFilters() {
    const query = dom.searchInput.value.trim().toLowerCase();

    state.filteredImages = state.allImages.filter(img => {
        const catOk    = state.activeCategory === 'all' || img.category === state.activeCategory;
        const searchOk = !query
            || img.title.toLowerCase().includes(query)
            || img.country.toLowerCase().includes(query)
            || img.category.toLowerCase().includes(query);
        return catOk && searchOk;
    });

    renderGallery(state.filteredImages);

    // Keep preview in sync
    if (state.previewOpen && state.filteredImages.length) {
        if (state.selectedIndex >= state.filteredImages.length) state.selectedIndex = 0;
        openPreview(state.selectedIndex);
    }
}

// Pill clicks
document.getElementById('filter-pills').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;

    document.querySelectorAll('.pill').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');
    state.activeCategory = pill.dataset.category;
    applyFilters();
});

// Search
dom.searchInput.addEventListener('input', () => {
    dom.searchClear.classList.toggle('visible', dom.searchInput.value.length > 0);
    applyFilters();
});
dom.searchClear.addEventListener('click', () => {
    dom.searchInput.value = '';
    dom.searchClear.classList.remove('visible');
    applyFilters();
    dom.searchInput.focus();
});


// ═══════════════════════════════════════════════════════════════
// LOAD MORE
// ═══════════════════════════════════════════════════════════════
dom.loadMoreBtn.addEventListener('click', () => {
    if (state.hasLoadedMore) return;

    dom.loadMoreBtn.classList.add('loading');
    dom.loadMoreBtn.querySelector('.btn-load-more__label').textContent = 'Loading...';

    setTimeout(() => {
        state.allImages = [...state.allImages, ...EXTRA_IMAGES];
        state.hasLoadedMore = true;
        applyFilters();
        updateFavBadge();

        dom.loadMoreBtn.classList.remove('loading');
        dom.loadMoreBtn.classList.add('done');
        dom.loadMoreBtn.querySelector('.btn-load-more__icon').innerHTML = '<i class="fa-solid fa-check"></i>';
        dom.loadMoreBtn.querySelector('.btn-load-more__label').textContent = 'All Loaded';
    }, 900);
});


// ═══════════════════════════════════════════════════════════════
// PREVIEW PANEL EVENTS
// ═══════════════════════════════════════════════════════════════
dom.previewClose.addEventListener('click', closePreview);
dom.previewPrev.addEventListener('click', () => navigatePreview(-1));
dom.previewNext.addEventListener('click', () => navigatePreview(1));
dom.previewFavBtn.addEventListener('click', () => {
    const current = state.filteredImages[state.selectedIndex];
    if (current) toggleFavorite(current.id);
});
dom.overlay.addEventListener('click', closePreview);
dom.ctrlPlay.addEventListener('click', toggleSlideshow);

// Zoom
dom.ctrlZoomIn.addEventListener('click', () => {
    state.zoomLevel = Math.min(state.zoomLevel + 0.25, 2.5);
    dom.previewImage.style.transform = `scale(${state.zoomLevel})`;
});
dom.ctrlZoomOut.addEventListener('click', () => {
    state.zoomLevel = Math.max(state.zoomLevel - 0.25, 1);
    dom.previewImage.style.transform = `scale(${state.zoomLevel})`;
});


// ═══════════════════════════════════════════════════════════════
// KEYBOARD NAVIGATION
// ═══════════════════════════════════════════════════════════════
document.addEventListener('keydown', e => {
    if (!state.previewOpen) return;

    switch (e.key) {
        case 'ArrowLeft':  e.preventDefault(); navigatePreview(-1); break;
        case 'ArrowRight': e.preventDefault(); navigatePreview(1);  break;
        case 'Escape':     closePreview(); break;
        case ' ':          e.preventDefault(); toggleSlideshow(); break;
        case 'f': case 'F':
            const cur = state.filteredImages[state.selectedIndex];
            if (cur) toggleFavorite(cur.id);
            break;
    }
});


// ═══════════════════════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════════════════════
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('travel-theme', theme); } catch {}
}

dom.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
});

// Restore
try {
    const saved = localStorage.getItem('travel-theme');
    if (saved) setTheme(saved);
} catch {}


// ═══════════════════════════════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════════════════════════════
dom.hamburger.addEventListener('click', () => {
    dom.hamburger.classList.toggle('open');
    dom.navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        dom.hamburger.classList.remove('open');
        dom.navMenu.classList.remove('open');
    });
});


// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
function init() {
    renderGallery(state.filteredImages);
    updateFavBadge();

    // Auto-open first image in preview on desktop
    if (window.innerWidth > 1024) {
        openPreview(0);
    } else {
        dom.previewPanel.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', init);
