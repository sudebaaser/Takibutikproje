const FALLBACK_PRODUCTS = [
    { id: 1, name: '14 Ayar Altın Kalp Kolye', price: 1250, categoryName: 'Kolye', categoryId: 1, stockQty: 15, brandName: 'AltınÇağ', brandId: 1, description: '45cm ince zincir üzerinde zarif kalp uçlu, 14 ayar sarı altın kolye.', imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop' },
    { id: 2, name: '925 Ayar Gümüş Taş Yüzük', price: 380, categoryName: 'Yüzük', categoryId: 2, stockQty: 30, brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı, beyaz zirkon taş kakmalı 925 ayar gümüş yüzük.', imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop' },
    { id: 3, name: 'Pırlanta Solitaire Küpe', price: 4800, categoryName: 'Küpe', categoryId: 3, stockQty: 5, brandName: 'DiamondLux', brandId: 3, description: '0.3 karat pırlanta, 18 ayar beyaz altın solitaire küpe.', imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop' },
    { id: 4, name: 'İnci Bileklik', price: 650, categoryName: 'Bileklik', categoryId: 4, stockQty: 20, brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi, 925 gümüş klipsli zarif bileklik.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&auto=format&fit=crop' },
    { id: 5, name: 'Altın Zincir Kolye', price: 2100, categoryName: 'Kolye', categoryId: 1, stockQty: 10, brandName: 'AltınÇağ', brandId: 1, description: '14 ayar altın, 50cm zincir kolye, şık ve modern tasarım.', imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop' },
    { id: 6, name: 'Gümüş Çiçek Küpe', price: 220, categoryName: 'Küpe', categoryId: 3, stockQty: 25, brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı çiçek motifli, 925 ayar gümüş küpe.', imageUrl: 'https://images.unsplash.com/photo-1588444650733-d0f3f394b8e4?w=600&auto=format&fit=crop' },
    { id: 7, name: 'Pırlanta Eternity Yüzük', price: 9500, categoryName: 'Yüzük', categoryId: 2, stockQty: 3, brandName: 'DiamondLux', brandId: 3, description: 'Tam eternity, toplam 1 karat pırlanta, 18 ayar beyaz altın.', imageUrl: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&auto=format&fit=crop' },
    { id: 8, name: 'İnci Kolye Set', price: 1850, categoryName: 'Set', categoryId: 5, stockQty: 8, brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi kolye ve küpe seti, hediye kutusunda.', imageUrl: 'https://images.unsplash.com/photo-1573408301185-9519bf4d0e94?w=600&auto=format&fit=crop' },
    { id: 9, name: 'Rose Gold Halka Yüzük', price: 780, categoryName: 'Yüzük', categoryId: 2, stockQty: 12, brandName: 'AltınÇağ', brandId: 1, description: 'Minimalist tasarım, 14 ayar rose gold halka yüzük.', imageUrl: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=600&auto=format&fit=crop' },
    { id: 10, name: 'Gümüş Zincir Bileklik', price: 290, categoryName: 'Bileklik', categoryId: 4, stockQty: 18, brandName: 'GümüşSanat', brandId: 2, description: '925 gümüş, ince zincir, kalp kilit detaylı bileklik.', imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop' },
    { id: 11, name: 'Altın Küpe Seti', price: 3200, categoryName: 'Set', categoryId: 5, stockQty: 6, brandName: 'AltınÇağ', brandId: 1, description: '14 ayar altın, 3\'lü küpe seti, farklı boyutlarda halka.', imageUrl: 'https://images.unsplash.com/photo-1570213489059-0aac6626cade?w=600&auto=format&fit=crop' },
    { id: 12, name: 'Safir Taşlı Kolye', price: 5400, categoryName: 'Kolye', categoryId: 1, stockQty: 4, brandName: 'DiamondLux', brandId: 3, description: 'Doğal safir taşı, 18 ayar beyaz altın kolye.', imageUrl: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&auto=format&fit=crop' }
];

const CATEGORY_MAP = { '1': 'Kolye', '2': 'Yüzük', '3': 'Küpe', '4': 'Bileklik', '5': 'Set' };
const BRAND_MAP = { '1': 'AltınÇağ', '2': 'GümüşSanat', '3': 'DiamondLux', '4': 'PearlBay' };

let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const ITEMS_PER_PAGE = 9;

function formatPrice(price) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
}

function addToCartById(encodedProduct) {
    try {
        const product = JSON.parse(decodeURIComponent(encodedProduct));
        CartManager.add(product);
    } catch (e) {
        showToast('Sepete eklenirken hata oluştu', 'error');
    }
}

function createProductCard(product) {
    const img = product.imageUrl || FALLBACK_PRODUCTS[0].imageUrl;
    const category = product.categoryName || CATEGORY_MAP[String(product.categoryId)] || 'Takı';
    const inStock = product.stockQty === undefined || product.stockQty > 0;
    const encoded = encodeURIComponent(JSON.stringify(product));

    return `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <div class="product-image-wrapper">
                <img src="${img}" alt="${product.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\'img-placeholder\'>💎</div>'">
                ${!inStock ? '<div style="position:absolute;top:1rem;left:1rem;"><span class="stock-badge out-of-stock">Tükendi</span></div>' : ''}
                ${inStock && product.stockQty > 0 && product.stockQty <= 5 ? `<div style="position:absolute;top:1rem;left:1rem;"><span class="stock-badge" style="background:rgba(255,152,0,0.1);color:#FF9800;border:1px solid rgba(255,152,0,0.3);">Son ${product.stockQty}</span></div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-primary" style="flex:1;padding:0.65rem 1rem;font-size:0.8rem;" onclick="event.stopPropagation();addToCartById('${encoded}')">Sepete Ekle</button>
                    <button class="btn-ghost" style="padding:0.65rem 0.875rem;" onclick="event.stopPropagation();window.location.href='product-detail.html?id=${product.id}'">👁</button>
                </div>
            </div>
        </div>
    `;
}

function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCount');

    if (!grid) return;

    const total = products.length;
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const paginated = products.slice(start, end);

    if (countEl) countEl.textContent = `${total} ürün bulundu`;

    if (paginated.length === 0) {
        grid.innerHTML = `
            <div class="no-results" style="grid-column:1/-1;">
                <div class="no-results-icon">🔍</div>
                <p style="font-family:'Playfair Display',serif;font-size:1.3rem;color:rgba(245,240,232,0.5);margin-bottom:0.5rem;">Ürün bulunamadı</p>
                <p style="font-size:0.9rem;margin-bottom:1.5rem;">Filtrelerinizi değiştirmeyi deneyin.</p>
                <button class="btn-secondary" onclick="resetFilters()">Filtreleri Temizle</button>
            </div>
        `;
        document.getElementById('paginationContainer').innerHTML = '';
        return;
    }

    grid.innerHTML = paginated.map(p => createProductCard(p)).join('');
    renderPagination(total);
}

function renderPagination(total) {
    const container = document.getElementById('paginationContainer');
    if (!container) return;

    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
    if (totalPages <= 1) { container.innerHTML = ''; return; }

    let html = '<div class="pagination">';
    if (currentPage > 1) {
        html += `<button class="page-btn" onclick="goToPage(${currentPage - 1})">‹ Önceki</button>`;
    }

    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
        html += `<button class="page-btn" onclick="goToPage(1)">1</button>`;
        if (startPage > 2) html += `<span style="color:rgba(245,240,232,0.3);padding:0.5rem;">...</span>`;
    }

    for (let i = startPage; i <= endPage; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += `<span style="color:rgba(245,240,232,0.3);padding:0.5rem;">...</span>`;
        html += `<button class="page-btn" onclick="goToPage(${totalPages})">${totalPages}</button>`;
    }

    if (currentPage < totalPages) {
        html += `<button class="page-btn" onclick="goToPage(${currentPage + 1})">Sonraki ›</button>`;
    }

    html += '</div>';
    container.innerHTML = html;
}

function goToPage(page) {
    currentPage = page;
    renderProducts(filteredProducts);
    window.scrollTo({ top: document.querySelector('.products-page-layout').offsetTop - 80, behavior: 'smooth' });
}

function applyFilters() {
    const searchText = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
    const categoryEl = document.querySelector('input[name="category"]:checked');
    const categoryVal = categoryEl ? categoryEl.value : '';
    const minPrice = parseFloat(document.getElementById('minPrice')?.value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice')?.value) || Infinity;
    const brandCbs = Array.from(document.querySelectorAll('.brand-cb:checked')).map(cb => cb.value);
    const inStockOnly = document.getElementById('inStockOnly')?.checked || false;

    filteredProducts = allProducts.filter(p => {
        if (searchText && !p.name.toLowerCase().includes(searchText)) return false;
        if (categoryVal && String(p.categoryId) !== categoryVal) return false;
        if (minPrice && p.price < minPrice) return false;
        if (maxPrice !== Infinity && p.price > maxPrice) return false;
        if (brandCbs.length && !brandCbs.includes(String(p.brandId))) return false;
        if (inStockOnly && p.stockQty <= 0) return false;
        return true;
    });

    currentPage = 1;
    sortAndRender();
}

function resetFilters() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    const allCatRadio = document.querySelector('input[name="category"][value=""]');
    if (allCatRadio) allCatRadio.checked = true;
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    if (minPrice) minPrice.value = '';
    if (maxPrice) maxPrice.value = '';
    document.querySelectorAll('.brand-cb').forEach(cb => { cb.checked = false; });
    const inStockOnly = document.getElementById('inStockOnly');
    if (inStockOnly) inStockOnly.checked = false;
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) sortSelect.value = 'default';

    filteredProducts = [...allProducts];
    currentPage = 1;
    renderProducts(filteredProducts);
}

function sortAndRender() {
    const sortVal = document.getElementById('sortSelect')?.value || 'default';
    const sorted = [...filteredProducts];

    if (sortVal === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortVal === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortVal === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    else if (sortVal === 'name-desc') sorted.sort((a, b) => b.name.localeCompare(a.name, 'tr'));
    else if (sortVal === 'newest') sorted.sort((a, b) => (b.id || 0) - (a.id || 0));

    filteredProducts = sorted;
    renderProducts(filteredProducts);
}

function renderSkeletons(count = 9) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = Array(count).fill(`
        <div class="product-card">
            <div class="product-image-wrapper skeleton" style="aspect-ratio:3/4;"></div>
            <div class="product-info">
                <div class="skeleton" style="height:12px;width:60%;margin-bottom:0.5rem;border-radius:4px;"></div>
                <div class="skeleton" style="height:20px;width:90%;margin-bottom:0.75rem;border-radius:4px;"></div>
                <div class="skeleton" style="height:24px;width:40%;border-radius:4px;"></div>
            </div>
        </div>
    `).join('');
}

async function loadProducts() {
    const countEl = document.getElementById('productCount');
    if (countEl) countEl.textContent = 'Ürünler yükleniyor...';
    renderSkeletons(9);

    try {
        const res = await ProductAPI.getAll();
        allProducts = Array.isArray(res) ? res : (res.data || res.content || res.products || []);
    } catch (e) {
        allProducts = FALLBACK_PRODUCTS;
    }

    if (!allProducts.length) allProducts = FALLBACK_PRODUCTS;

    filteredProducts = [...allProducts];

    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        const radio = document.querySelector(`input[name="category"][value="${categoryParam}"]`);
        if (radio) {
            radio.checked = true;
            filteredProducts = allProducts.filter(p => String(p.categoryId) === categoryParam);
        }
    }

    currentPage = 1;
    renderProducts(filteredProducts);
}

function toggleMobileFilter() {
    const sidebar = document.getElementById('filterSidebar');
    if (sidebar) sidebar.classList.toggle('mobile-open');
}

function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!hamburger || !mobileMenu) return;
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });
}

function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

function initMobileFilterBtn() {
    const btn = document.getElementById('mobileFilterToggle');
    if (btn && window.innerWidth <= 768) {
        btn.style.display = 'block';
    }
    window.addEventListener('resize', () => {
        if (btn) btn.style.display = window.innerWidth <= 768 ? 'block' : 'none';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initHamburger();
    initMobileFilterBtn();
    loadProducts();
});

document.addEventListener('cartUpdated', () => {
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(b => { b.textContent = CartManager.getCount(); });
});
