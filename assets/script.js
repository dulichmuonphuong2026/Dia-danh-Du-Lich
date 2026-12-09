document.addEventListener('DOMContentLoaded', () => {
  const isSubPage = window.location.pathname.includes('/bai-viet/');
  const basePath = isSubPage ? '../' : '';

  // 1. Tự động đổ danh sách bài viết vào Menu Dropdown (Desktop & Mobile)
  if (typeof ARTICLES_DATA !== 'undefined') {
    const desktopMenu = document.getElementById('nav-dropdown-list');
    const mobileMenu = document.getElementById('mobile-nav-list');
    const menuHtml = ARTICLES_DATA.map(item => `
      <li>
        <a href="${basePath}bai-viet/${item.slug}.html" class="block px-3 py-2 text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-900 rounded-md transition">
          ${item.id}. ${item.title}
        </a>
      </li>
    `).join('');

    if (desktopMenu) desktopMenu.innerHTML = menuHtml;
    if (mobileMenu) mobileMenu.innerHTML = menuHtml;
  }

  // 2. Điều khiển Menu Mobile
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }

  // 3. Dựng lưới bài viết & Bộ lọc trên Trang chủ
  const gridContainer = document.getElementById('articles-grid');
  const searchInput = document.getElementById('search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const emptyMsg = document.getElementById('empty-result');
  let activeCategory = 'all';

  function renderHomeCards() {
    if (!gridContainer || typeof ARTICLES_DATA === 'undefined') return;
    const keyword = (searchInput ? searchInput.value : '').toLowerCase().trim();

    const filtered = ARTICLES_DATA.filter(item => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchText = !keyword ||
        item.title.toLowerCase().includes(keyword) ||
        item.subtitle.toLowerCase().includes(keyword) ||
        item.summary.toLowerCase().includes(keyword) ||
        item.location.toLowerCase().includes(keyword);
      return matchCat && matchText;
    });

    if (emptyMsg) {
      emptyMsg.classList.toggle('hidden', filtered.length > 0);
    }

    gridContainer.innerHTML = filtered.map(item => `
      <article class="bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col">
        <a href="bai-viet/${item.slug}.html" class="block relative aspect-[16/10] bg-emerald-950 overflow-hidden group">
          <img src="images/${item.image}"
               alt="${item.title}"
               class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
               onerror="handlePublicFallbackImage(this, '${item.title}')">
          <span class="absolute top-3 left-3 bg-emerald-950/85 text-white text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
            ${item.id} • ${item.categoryLabel}
          </span>
        </a>
        <div class="p-5 flex-1 flex flex-col">
          <p class="text-xs text-amber-800 font-medium mb-1">${item.location}</p>
          <h3 class="font-serif-display text-xl font-bold text-stone-900 mb-2 leading-snug">
            <a href="bai-viet/${item.slug}.html" class="hover:text-emerald-800 transition">${item.title}</a>
          </h3>
          <p class="text-sm text-stone-600 line-clamp-3 mb-4 flex-1 leading-relaxed">${item.summary}</p>
          <div class="pt-3 border-t border-stone-100 flex items-center justify-between">
            <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(item.mapQuery)}"
               target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-emerald-800 transition">
              <svg class="w-3.5 h-3.5 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              Chỉ đường
            </a>
            <a href="bai-viet/${item.slug}.html" class="inline-flex items-center gap-1 text-sm font-semibold text-emerald-900 hover:text-amber-700 transition">
              Đọc bài viết
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </article>
    `).join('');
  }

  if (gridContainer) {
    renderHomeCards();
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

  // 4. Tự động nhúng khối Bản đồ & Nút chỉ đường Google Maps vào trang bài viết chi tiết
  const mapSection = document.getElementById('google-map-section');
  if (mapSection) {
    const query = mapSection.getAttribute('data-map-query') || 'Ninh Bình';
    const placeTitle = mapSection.getAttribute('data-place-title') || query;
    const encodedQuery = encodeURIComponent(query);

    mapSection.innerHTML = `
      <div class="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm mt-8">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-amber-700">Bản đồ & Lộ trình di chuyển</span>
            <h2 class="font-serif-display text-2xl font-bold text-emerald-950 mt-0.5">Vị trí ${placeTitle}</h2>
            <p class="text-sm text-stone-600 mt-1">${query}</p>
          </div>
          <a href="https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}"
             target="_blank" rel="noopener noreferrer"
             class="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white font-semibold text-sm px-5 py-3 rounded-xl shadow transition">
            <svg class="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
            </svg>
            <span>Chỉ đường trên Google Maps</span>
          </a>
        </div>
        <div class="w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-stone-200 bg-stone-100">
          <iframe
            title="Bản đồ chỉ đường tới ${placeTitle}"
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
});

// Ảnh nền trang nhã dành cho khách xem nếu thư mục images/ chưa có tệp ảnh tương ứng
function handlePublicFallbackImage(imgEl, titleText) {
  const wrapper = imgEl.parentElement;
  if (!wrapper) return;
  wrapper.innerHTML = `
    <div class="w-full h-full min-h-[210px] bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 flex flex-col items-center justify-center text-center p-6 text-white">
      <span class="text-amber-300/90 text-xs uppercase tracking-widest font-semibold mb-1">Di Sản Văn Hóa Ninh Bình</span>
      <span class="font-serif-display text-lg sm:text-xl font-bold text-white/95">${titleText}</span>
    </div>
  `;
}
