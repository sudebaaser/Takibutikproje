const FALLBACK_PRODUCTS = [
    { id: 1, name: '14 Ayar Altın Kalp Kolye', price: 1250, categoryName: 'Kolye', categoryId: 1, stockQty: 15, sku: 'ALT-KLY-001', brandName: 'AltınÇağ', brandId: 1, description: '45cm ince zincir üzerinde zarif kalp uçlu, 14 ayar sarı altın kolye.', imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop' },
    { id: 2, name: '925 Ayar Gümüş Taş Yüzük', price: 380, categoryName: 'Yüzük', categoryId: 2, stockQty: 30, sku: 'GUM-YUZ-001', brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı, beyaz zirkon taş kakmalı 925 ayar gümüş yüzük.', imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop' },
    { id: 3, name: 'Pırlanta Solitaire Küpe', price: 4800, categoryName: 'Küpe', categoryId: 3, stockQty: 5, sku: 'PIR-KUP-001', brandName: 'DiamondLux', brandId: 3, description: '0.3 karat pırlanta, 18 ayar beyaz altın solitaire küpe.', imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop' },
    { id: 4, name: 'İnci Bileklik', price: 650, categoryName: 'Bileklik', categoryId: 4, stockQty: 20, sku: 'INC-BIL-001', brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi, 925 gümüş klipsli zarif bileklik.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&auto=format&fit=crop' },
    { id: 5, name: 'Altın Zincir Kolye', price: 2100, categoryName: 'Kolye', categoryId: 1, stockQty: 10, sku: 'ALT-KLY-002', brandName: 'AltınÇağ', brandId: 1, description: '14 ayar altın, 50cm zincir kolye, şık ve modern tasarım.', imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop' },
    { id: 6, name: 'Gümüş Çiçek Küpe', price: 220, categoryName: 'Küpe', categoryId: 3, stockQty: 25, sku: 'GUM-KUP-001', brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı çiçek motifli, 925 ayar gümüş küpe.', imageUrl: 'https://images.unsplash.com/photo-1588444650733-d0f3f394b8e4?w=600&auto=format&fit=crop' },
    { id: 7, name: 'Pırlanta Eternity Yüzük', price: 9500, categoryName: 'Yüzük', categoryId: 2, stockQty: 3, sku: 'PIR-YUZ-001', brandName: 'DiamondLux', brandId: 3, description: 'Tam eternity, toplam 1 karat pırlanta, 18 ayar beyaz altın.', imageUrl: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&auto=format&fit=crop' },
    { id: 8, name: 'İnci Kolye Set', price: 1850, categoryName: 'Set', categoryId: 5, stockQty: 8, sku: 'INC-SET-001', brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi kolye ve küpe seti, hediye kutusunda.', imageUrl: 'https://images.unsplash.com/photo-1573408301185-9519bf4d0e94?w=600&auto=format&fit=crop' }
];

const CATEGORY_NAMES = { 1: 'Kolye', 2: 'Yüzük', 3: 'Küpe', 4: 'Bileklik', 5: 'Set' };

function navigateToCategory(id) {
    window.location.href = 'products.html?category=' + id;
}

function formatPrice(price) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
}

function createProductCard(product) {
    const img = product.imageUrl || FALLBACK_PRODUCTS[Math.floor(Math.random() * FALLBACK_PRODUCTS.length)].imageUrl;
    const category = product.categoryName || CATEGORY_NAMES[product.categoryId] || 'Takı';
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

function createProductCardSafe(product) {
    const img = product.imageUrl || FALLBACK_PRODUCTS[Math.floor(Math.random() * FALLBACK_PRODUCTS.length)].imageUrl;
    const category = product.categoryName || CATEGORY_NAMES[product.categoryId] || 'Takı';
    const inStock = product.stockQty === undefined || product.stockQty > 0;
    const productJson = encodeURIComponent(JSON.stringify(product));

    return `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'">
            <div class="product-image-wrapper">
                <img src="${img}" alt="${product.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\'img-placeholder\'>💎</div>'">
                ${!inStock ? '<div style="position:absolute;top:1rem;left:1rem;"><span class="stock-badge out-of-stock">Tükendi</span></div>' : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn-primary" style="flex:1;padding:0.65rem 1rem;font-size:0.8rem;" onclick="event.stopPropagation();addToCartById('${productJson}')">Sepete Ekle</button>
                    <button class="btn-ghost" style="padding:0.65rem 0.875rem;" onclick="event.stopPropagation();window.location.href='product-detail.html?id=${product.id}'">👁</button>
                </div>
            </div>
        </div>
    `;
}

function addToCartById(encodedProduct) {
    try {
        const product = JSON.parse(decodeURIComponent(encodedProduct));
        CartManager.add(product);
    } catch (e) {
        showToast('Sepete eklenirken hata oluştu', 'error');
    }
}

function renderSkeletons(containerId, count = 4) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = Array(count).fill(`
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

async function loadHomeProducts() {
    renderSkeletons('newArrivalsGrid', 4);
    renderSkeletons('bestsellersGrid', 4);

    let products = [];
    try {
        const res = await ProductAPI.getAll();
        products = Array.isArray(res) ? res : (res.data || res.content || res.products || []);
    } catch (e) {
        products = FALLBACK_PRODUCTS;
    }

    if (!products.length) products = FALLBACK_PRODUCTS;

    const newArrivals = products.slice(0, 4);
    const bestsellers = products.slice(0, 8).reverse().slice(0, 4);

    const newGrid = document.getElementById('newArrivalsGrid');
    const bestGrid = document.getElementById('bestsellersGrid');
    if (newGrid) newGrid.innerHTML = newArrivals.map(p => createProductCardSafe(p)).join('');
    if (bestGrid) bestGrid.innerHTML = bestsellers.map(p => createProductCardSafe(p)).join('');
}

function handleNewsletter() {
    const email = document.getElementById('newsletterEmail');
    if (!email || !email.value.trim()) {
        showToast('Lütfen e-posta adresinizi girin', 'error');
        return;
    }
    if (!/\S+@\S+\.\S+/.test(email.value)) {
        showToast('Geçerli bir e-posta adresi girin', 'error');
        return;
    }
    email.value = '';
    showToast('Bültenimize başarıyla kaydoldunuz! ✦', 'success');
}

function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
    });

    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        });
    });
}

function initIntersectionObserver() {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initHamburger();
    loadHomeProducts();
    initIntersectionObserver();
});

document.addEventListener('cartUpdated', () => {
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(b => { b.textContent = CartManager.getCount(); });
});
