const UI_I18N = {
  vi: {
    pageTitle: "Cẩm Nang Số Di Sản Văn Hóa Ninh Bình",
    brandTitle: "Di Sản Ninh Bình",
    brandSubtitle: "Cẩm nang văn hóa & du lịch",
    navHome: "Trang chủ",
    navDestinations: "Địa danh Văn hóa",
    navExplore: "Khám phá ngay",
    mobileListLabel: "Danh sách địa danh",
    heroBadge: "Cẩm Nang Số Di Sản & Du Lịch",
    heroTitle: "Khám Phá Vùng Đất Cố Đô Hoa Lư – Di Sản Ninh Bình",
    heroDesc: "Tra cứu nhanh lịch sử, kiến trúc và bản đồ chỉ đường tới các danh thắng tiêu biểu tại Ninh Bình.",
    heroBtnExplore: "Khám phá các địa danh",
    heroBtnStart: "Bắt đầu từ Cố đô Hoa Lư →",
    sectionKicker: "Hành trình khám phá",
    sectionTitle: "Danh Mục Địa Danh Tiêu Biểu",
    sectionDesc: "Chọn từng địa danh để xem chi tiết lịch sử, kiến trúc và chỉ đường Google Maps.",
    searchPlaceholder: "Tìm tên địa danh (hỗ trợ gõ không dấu: hoa lu, trang an...)",
    filterAll: "Tất cả",
    filterHistory: "Lịch sử Vương triều",
    filterHeritage: "Di sản & Thi ca",
    filterSpiritual: "Kiến trúc Tâm linh",
    filterFolk: "Tín ngưỡng Dân gian",
    searchLabel: "Tìm địa danh",
    menuLabel: "Mở menu",
    emptyResult: "Không tìm thấy địa danh phù hợp với từ khóa của bạn.",
    btnDirections: "Chỉ đường",
    btnReadMore: "Đọc bài viết",
    footerTitle: "© 2026 Cẩm Nang Số Di Sản Văn Hóa Ninh Bình",
    footerSub: "Dự án STEM & Quảng bá Du lịch Địa phương",
    mapKicker: "Bản đồ & Lộ trình di chuyển",
    mapTitlePrefix: "Vị trí ",
    mapBtn: "Chỉ đường trên Google Maps",
    prevArticle: "← Bài trước",
    nextArticle: "Bài tiếp theo →"
  },
  en: {
    pageTitle: "Ninh Binh Cultural Heritage Digital Guide",
    brandTitle: "Ninh Binh Heritage",
    brandSubtitle: "Cultural & Travel Digital Guide",
    navHome: "Home",
    navDestinations: "Cultural Sites",
    navExplore: "Explore Now",
    mobileListLabel: "Heritage Destinations",
    heroBadge: "Digital Heritage & Travel Guide",
    heroTitle: "Discover Hoa Lu Ancient Capital – Heritage of Ninh Binh",
    heroDesc: "Quickly explore history, architecture, and Google Maps directions to iconic landmarks in Ninh Binh.",
    heroBtnExplore: "Explore Destinations",
    heroBtnStart: "Start with Hoa Lu Ancient Capital →",
    sectionKicker: "Discovery Journey",
    sectionTitle: "Featured Heritage Destinations",
    sectionDesc: "Select any landmark to explore its history, architecture, and Google Maps directions.",
    searchPlaceholder: "Search destinations (e.g., Hoa Lu, Trang An, Hang Mua...)",
    filterAll: "All",
    filterHistory: "Dynastic History",
    filterHeritage: "Heritage & Poetry",
    filterSpiritual: "Spiritual Architecture",
    filterFolk: "Folk Beliefs",
    searchLabel: "Search destinations",
    menuLabel: "Open menu",
    emptyResult: "No destinations matched your search keywords.",
    btnDirections: "Directions",
    btnReadMore: "Read more",
    footerTitle: "© 2026 Ninh Binh Cultural Heritage Digital Guide",
    footerSub: "STEM Project & Local Tourism Promotion",
    mapKicker: "Map & Navigation",
    mapTitlePrefix: "Location of ",
    mapBtn: "Get Directions on Google Maps",
    prevArticle: "← Previous",
    nextArticle: "Next →"
  }
};

// Chuẩn hóa chuỗi tiếng Việt không dấu để hỗ trợ tìm kiếm linh hoạt
function removeAccents(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

// Làm sạch ký tự HTML đặc biệt để phòng chống lỗ hổng XSS
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCurrentLang() {
  const urlParams = new URLSearchParams(window.location.search);
  const urlLang = urlParams.get('lang');
  if (urlLang === 'en' || urlLang === 'vi') {
    localStorage.setItem('nb_heritage_lang', urlLang);
    return urlLang;
  }
  const saved = localStorage.getItem('nb_heritage_lang');
  return (saved === 'en' || saved === 'vi') ? saved : 'vi';
}

document.addEventListener('DOMContentLoaded', () => {
  const isSubPage = window.location.pathname.includes('/bai-viet/');
  const basePath = isSubPage ? '../' : '';
  let currentLang = getCurrentLang();

  const gridContainer = document.getElementById('articles-grid');
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const emptyMsg = document.getElementById('empty-result');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  let activeCategory = 'all';

  function renderNavMenus() {
    if (typeof ARTICLES_DATA === 'undefined') return;
    const desktopMenu = document.getElementById('nav-dropdown-list');
    const mobileMenu = document.getElementById('mobile-nav-list');
    const menuHtml = ARTICLES_DATA.map(item => {
      const displayTitle = (currentLang === 'en' && item.title_en) ? item.title_en : item.title;
      return `
        <li>
          <a href="${basePath}bai-viet/${encodeURIComponent(item.slug)}.html" class="block px-3 py-2 text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 rounded-md transition">
            ${escapeHtml(item.id)}. ${escapeHtml(displayTitle)}
          </a>
        </li>
      `;
    }).join('');

    if (desktopMenu) desktopMenu.innerHTML = menuHtml;
    if (mobileMenu) mobileMenu.innerHTML = menuHtml;
  }

  function renderHomeCards() {
    if (!gridContainer || typeof ARTICLES_DATA === 'undefined') return;
    const dict = UI_I18N[currentLang] || UI_I18N.vi;
    const keyword = removeAccents(searchInput ? searchInput.value : '');

    const filtered = ARTICLES_DATA.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      if (!keyword) return matchCat;
      const haystack = removeAccents([
        item.title, item.title_en,
        item.subtitle, item.subtitle_en,
        item.summary, item.summary_en,
        item.location, item.location_en,
        item.categoryLabel, item.categoryLabel_en
      ].filter(Boolean).join(' '));
      return matchCat && keyword.split(/\s+/).every(word => haystack.includes(word));
    });

    if (emptyMsg) {
      emptyMsg.classList.toggle('hidden', filtered.length > 0);
    }

    gridContainer.innerHTML = filtered.map(item => {
      const rawTitle = (currentLang === 'en' && item.title_en) ? item.title_en : item.title;
      const title = escapeHtml(rawTitle);
      const catLabel = escapeHtml((currentLang === 'en' && item.categoryLabel_en) ? item.categoryLabel_en : item.categoryLabel);
      const location = escapeHtml((currentLang === 'en' && item.location_en) ? item.location_en : item.location);
      const summary = escapeHtml((currentLang === 'en' && item.summary_en) ? item.summary_en : item.summary);
      const safeSlug = encodeURIComponent(item.slug);
      const safeImg = encodeURI(item.image || '');
      const jsSafeTitle = rawTitle.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');

      return `
        <article class="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
          <a href="bai-viet/${safeSlug}.html" class="block relative aspect-[16/10] bg-emerald-950 overflow-hidden group">
            <img src="images/${safeImg}"
                 alt="${title}"
                 loading="lazy"
                 class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                 onerror="handlePublicFallbackImage(this, '${jsSafeTitle}')">
            <span class="absolute top-3 left-3 bg-emerald-950/85 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
              ${escapeHtml(item.id)} • ${catLabel}
            </span>
          </a>
          <div class="p-5 flex-1 flex flex-col">
            <p class="text-xs text-amber-800 font-medium mb-1">${location}</p>
            <h3 class="font-serif-display text-xl font-bold text-stone-900 mb-2 leading-snug">
              <a href="bai-viet/${safeSlug}.html" class="hover:text-emerald-800 transition">${title}</a>
            </h3>
            <div class="flex-1 mb-4"><p class="text-sm text-stone-600 line-clamp-3 leading-relaxed">${summary}</p></div>
            <div class="pt-3 border-t border-stone-100 flex items-center justify-between">
              <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(item.mapQuery || item.title)}"
                 target="_blank" rel="noopener noreferrer"
                 class="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-emerald-800 transition">
                <svg class="w-3.5 h-3.5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                ${escapeHtml(dict.btnDirections)}
              </a>
              <a href="bai-viet/${safeSlug}.html" class="inline-flex items-center gap-1 text-sm font-semibold text-emerald-900 hover:text-amber-700 transition">
                ${escapeHtml(dict.btnReadMore)}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderMapSection() {
    const mapSection = document.getElementById('google-map-section');
    if (!mapSection) return;
    const dict = UI_I18N[currentLang] || UI_I18N.vi;
    const query = mapSection.getAttribute('data-map-query') || 'Ninh Bình';
    const rawPlaceTitle = (currentLang === 'en' && mapSection.getAttribute('data-place-title-en'))
      ? mapSection.getAttribute('data-place-title-en')
      : (mapSection.getAttribute('data-place-title') || query);
    const placeTitle = escapeHtml(rawPlaceTitle);
    const encodedQuery = encodeURIComponent(query);

    mapSection.innerHTML = `
      <div class="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm mt-8">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-700">${escapeHtml(dict.mapKicker)}</span>
            <h2 class="font-serif-display text-2xl font-bold text-emerald-950 mt-0.5">${escapeHtml(dict.mapTitlePrefix)}${placeTitle}</h2>
            <p class="text-sm text-stone-600 mt-1">${escapeHtml(query)}</p>
          </div>
          <a href="https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}"
             target="_blank" rel="noopener noreferrer"
             class="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow transition">
            <svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
            </svg>
            <span>${escapeHtml(dict.mapBtn)}</span>
          </a>
        </div>
        <div class="w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
          <iframe
            title="Google Maps - ${placeTitle}"
            width="100%"
            height="100%"
            style="border:0;"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed">
          </iframe>
        </div>
      </div>
    `;
  }

  // Tự động đồng bộ nút "Bài trước / Bài tiếp theo" từ ARTICLES_DATA để không bị đứt gãy khi thêm/xóa bài
  function renderArticlePrevNext() {
    if (!isSubPage || typeof ARTICLES_DATA === 'undefined') return;
    const navBox = document.getElementById('article-prev-next');
    if (!navBox) return;

    const pathFile = window.location.pathname.split('/').pop() || '';
    const currentSlug = pathFile.replace(/\.html$/i, '');
    const idx = ARTICLES_DATA.findIndex(item => item.slug === currentSlug);
    if (idx < 0) return;

    const dict = UI_I18N[currentLang] || UI_I18N.vi;
    const prevPost = idx > 0 ? ARTICLES_DATA[idx - 1] : null;
    const nextPost = idx < ARTICLES_DATA.length - 1 ? ARTICLES_DATA[idx + 1] : null;

    const prevTitle = prevPost ? escapeHtml((currentLang === 'en' && prevPost.title_en) ? prevPost.title_en : prevPost.title) : '';
    const nextTitle = nextPost ? escapeHtml((currentLang === 'en' && nextPost.title_en) ? nextPost.title_en : nextPost.title) : '';

    const prevHtml = prevPost
      ? `<a href="${encodeURIComponent(prevPost.slug)}.html" class="flex-1 p-4 bg-white border border-stone-200 rounded-xl hover:border-emerald-700 transition text-left">
          <span class="text-xs text-stone-500 block">${escapeHtml(dict.prevArticle)}</span>
          <span class="font-serif-display font-bold text-emerald-950">${escapeHtml(prevPost.id)}. ${prevTitle}</span>
        </a>`
      : `<div class="flex-1"></div>`;

    const nextHtml = nextPost
      ? `<a href="${encodeURIComponent(nextPost.slug)}.html" class="flex-1 p-4 bg-white border border-stone-200 rounded-xl hover:border-emerald-700 transition text-right">
          <span class="text-xs text-stone-500 block">${escapeHtml(dict.nextArticle)}</span>
          <span class="font-serif-display font-bold text-emerald-950">${escapeHtml(nextPost.id)}. ${nextTitle}</span>
        </a>`
      : `<div class="flex-1"></div>`;

    navBox.innerHTML = prevHtml + nextHtml;

    // Đồng bộ tiêu đề tab trình duyệt trên trang bài viết theo ngôn ngữ hiện tại
    const currentItem = ARTICLES_DATA[idx];
    if (currentItem) {
      const pageName = (currentLang === 'en' && currentItem.title_en) ? currentItem.title_en : currentItem.title;
      document.title = `${pageName} – ${dict.brandTitle}`;
    }
  }

  function applyLanguage(lang) {
    currentLang = (lang === 'en') ? 'en' : 'vi';
    localStorage.setItem('nb_heritage_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = UI_I18N[currentLang];
    if (!isSubPage) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (searchInput) {
      searchInput.placeholder = dict.searchPlaceholder;
      searchInput.setAttribute('aria-label', dict.searchLabel);
    }

    document.querySelectorAll('[data-lang-block]').forEach(block => {
      const blockLang = block.getAttribute('data-lang-block');
      block.classList.toggle('hidden', blockLang !== currentLang);
    });

    document.querySelectorAll('.lang-switch-btn, [data-lang-btn]').forEach(btn => {
      const btnLang = btn.getAttribute('data-set-lang') || btn.getAttribute('data-lang-btn');
      btn.setAttribute('aria-pressed', String(btnLang === currentLang));
      if (btnLang === currentLang) {
        btn.classList.add('bg-emerald-900', 'text-white');
        btn.classList.remove('text-stone-600');
      } else {
        btn.classList.remove('bg-emerald-900', 'text-white');
        btn.classList.add('text-stone-600');
      }
    });

    if (mobileBtn) mobileBtn.setAttribute('aria-label', dict.menuLabel);
    // Ảnh trong bài: dùng chú thích theo ngôn ngữ đang chọn làm mô tả ảnh
    document.querySelectorAll('main figure').forEach(fig => {
      const img = fig.querySelector('img');
      const cap = fig.querySelector(`figcaption [data-lang-block="${currentLang}"]`);
      if (img && cap) img.alt = cap.textContent.trim();
    });

    renderNavMenus();
    renderHomeCards();
    renderMapSection();
    renderArticlePrevNext();
  }

  document.querySelectorAll('.lang-switch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-set-lang'));
    });
  });

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  if (gridContainer) {
    if (searchInput) searchInput.addEventListener('input', renderHomeCards);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-filter');
        filterBtns.forEach(b => {
          b.classList.remove('bg-emerald-900', 'text-white', 'border-emerald-900');
          b.classList.add('bg-white', 'text-stone-700', 'border-stone-300');
        });
        btn.classList.remove('bg-white', 'text-stone-700', 'border-stone-300');
        btn.classList.add('bg-emerald-900', 'text-white', 'border-emerald-900');
        renderHomeCards();
      });
    });
  }

  window.setSiteLanguage = applyLanguage;
  applyLanguage(currentLang);
});

function handlePublicFallbackImage(imgEl, titleText) {
  const wrapper = imgEl.parentElement;
  if (!wrapper) return;
  const lang = localStorage.getItem('nb_heritage_lang') || 'vi';
  const badgeText = lang === 'en' ? 'Ninh Binh Cultural Heritage' : 'Di Sản Văn Hóa Ninh Bình';
  wrapper.innerHTML = `
    <div class="w-full h-full min-h-[210px] bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 flex flex-col items-center justify-center text-center p-6 text-white">
      <span class="text-amber-300/90 text-xs uppercase tracking-widest font-semibold mb-1">${escapeHtml(badgeText)}</span>
      <span class="font-serif-display text-lg sm:text-xl font-bold text-white/95">${escapeHtml(titleText)}</span>
    </div>
  `;
}
