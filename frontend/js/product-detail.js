const FALLBACK_PRODUCTS = [
    { id: 1, name: '14 Ayar Altın Kalp Kolye', price: 1250, categoryName: 'Kolye', categoryId: 1, stockQty: 15, sku: 'ALT-KLY-001', brandName: 'AltınÇağ', brandId: 1, description: '45cm ince zincir üzerinde zarif kalp uçlu, 14 ayar sarı altın kolye. Özel günlere ve her güne uygun şık tasarım.', imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop' },
    { id: 2, name: '925 Ayar Gümüş Taş Yüzük', price: 380, categoryName: 'Yüzük', categoryId: 2, stockQty: 30, sku: 'GUM-YUZ-001', brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı, beyaz zirkon taş kakmalı 925 ayar gümüş yüzük. Tüm boyutlarda mevcuttur.', imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop' },
    { id: 3, name: 'Pırlanta Solitaire Küpe', price: 4800, categoryName: 'Küpe', categoryId: 3, stockQty: 5, sku: 'PIR-KUP-001', brandName: 'DiamondLux', brandId: 3, description: '0.3 karat pırlanta, 18 ayar beyaz altın solitaire küpe. Sertifikalı pırlanta.', imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&auto=format&fit=crop' },
    { id: 4, name: 'İnci Bileklik', price: 650, categoryName: 'Bileklik', categoryId: 4, stockQty: 20, sku: 'INC-BIL-001', brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi, 925 gümüş klipsli zarif bileklik.', imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&auto=format&fit=crop' },
    { id: 5, name: 'Altın Zincir Kolye', price: 2100, categoryName: 'Kolye', categoryId: 1, stockQty: 10, sku: 'ALT-KLY-002', brandName: 'AltınÇağ', brandId: 1, description: '14 ayar altın, 50cm zincir kolye, şık ve modern tasarım.', imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop' },
    { id: 6, name: 'Gümüş Çiçek Küpe', price: 220, categoryName: 'Küpe', categoryId: 3, stockQty: 25, sku: 'GUM-KUP-001', brandName: 'GümüşSanat', brandId: 2, description: 'El yapımı çiçek motifli, 925 ayar gümüş küpe.', imageUrl: 'https://images.unsplash.com/photo-1588444650733-d0f3f394b8e4?w=800&auto=format&fit=crop' },
    { id: 7, name: 'Pırlanta Eternity Yüzük', price: 9500, categoryName: 'Yüzük', categoryId: 2, stockQty: 3, sku: 'PIR-YUZ-001', brandName: 'DiamondLux', brandId: 3, description: 'Tam eternity, toplam 1 karat pırlanta, 18 ayar beyaz altın.', imageUrl: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=800&auto=format&fit=crop' },
    { id: 8, name: 'İnci Kolye Set', price: 1850, categoryName: 'Set', categoryId: 5, stockQty: 8, sku: 'INC-SET-001', brandName: 'PearlBay', brandId: 4, description: 'Doğal tatlı su incisi kolye ve küpe seti, hediye kutusunda.', imageUrl: 'https://images.unsplash.com/photo-1573408301185-9519bf4d0e94?w=800&auto=format&fit=crop' }
];

let currentProduct = null;
let selectedQty = 1;

function formatPrice(price) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
}

function getUrlParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function switchTab(btn, tabId) {
    document.querySelectorAll('.product-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => { t.style.display = 'none'; });
    btn.classList.add('active');
    document.getElementById(tabId).style.display = 'block';
}

function changeQty(delta) {
    selectedQty = Math.max(1, selectedQty + delta);
    const display = document.getElementById('qtyDisplay');
    if (display) display.textContent = selectedQty;
}

function renderProduct(p) {
    currentProduct = p;
    document.title = `${p.name} | TakıButik`;
    const breadcrumb = document.getElementById('breadcrumbProduct');
    if (breadcrumb) breadcrumb.textContent = p.name;

    const inStock = p.stockQty === undefined || p.stockQty > 0;
    const img = p.imageUrl || FALLBACK_PRODUCTS[0].imageUrl;

    const detail = document.getElementById('productDetail');
    if (!detail) return;

    detail.innerHTML = `
        <div>
            <div style="position:relative;border-radius:4px;overflow:hidden;background:#1A1A1A;">
                <img src="${img}" alt="${p.name}" class="product-detail-image" id="mainProductImage" onerror="this.src='https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop'">
            </div>
        </div>

        <div>
            <div style="margin-bottom:1rem;">
                <span style="color:#C9A84C;font-size:0.75rem;text-transform:uppercase;letter-spacing:2px;">${p.categoryName || 'Takı'}</span>
                ${p.brandName ? `<span style="color:rgba(245,240,232,0.3);margin:0 0.5rem;">·</span><span style="color:rgba(245,240,232,0.5);font-size:0.8rem;">${p.brandName}</span>` : ''}
            </div>

            <h1 class="product-detail-title">${p.name}</h1>
            <div class="product-detail-price">${formatPrice(p.price)}</div>

            <div style="margin-bottom:1.5rem;">
                ${inStock
                    ? `<span class="stock-badge in-stock">✓ Stokta Var${p.stockQty > 0 && p.stockQty <= 10 ? ` — Son ${p.stockQty}` : ''}</span>`
                    : `<span class="stock-badge out-of-stock">✗ Tükendi</span>`
                }
            </div>

            <p style="color:rgba(245,240,232,0.65);line-height:1.8;margin-bottom:1.5rem;font-size:0.95rem;">${p.description || 'Ürün açıklaması mevcut değil.'}</p>

            <div class="qty-selector">
                <span style="color:rgba(245,240,232,0.6);font-size:0.85rem;text-transform:uppercase;letter-spacing:1px;">Adet:</span>
                <div style="display:flex;align-items:center;gap:0;border:1px solid rgba(201,168,76,0.3);border-radius:4px;overflow:hidden;">
                    <button class="qty-btn" onclick="changeQty(-1)" style="border:none;border-radius:0;width:36px;height:36px;">−</button>
                    <span id="qtyDisplay" style="padding:0 1.25rem;color:#F5F0E8;font-size:1rem;min-width:40px;text-align:center;">${selectedQty}</span>
                    <button class="qty-btn" onclick="changeQty(1)" style="border:none;border-radius:0;width:36px;height:36px;">+</button>
                </div>
            </div>

            <div style="display:flex;gap:0.75rem;margin-bottom:1.5rem;flex-wrap:wrap;">
                <button class="btn-primary" style="flex:2;min-width:160px;" onclick="addCurrentToCart()" ${!inStock ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
                    ${inStock ? '🛒 Sepete Ekle' : 'Tükendi'}
                </button>
                <button class="btn-secondary" style="flex:1;min-width:100px;" onclick="buyNow()">
                    Hemen Al
                </button>
            </div>

            <div style="display:flex;flex-direction:column;gap:0.5rem;padding:1.25rem;background:#1A1A1A;border:1px solid rgba(201,168,76,0.1);border-radius:4px;">
                <div style="display:flex;align-items:center;gap:0.75rem;color:rgba(245,240,232,0.6);font-size:0.85rem;">
                    <span>🚚</span> Ücretsiz kargo — 2-3 iş günü teslimat
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;color:rgba(245,240,232,0.6);font-size:0.85rem;">
                    <span>↩</span> 14 gün içinde ücretsiz iade
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;color:rgba(245,240,232,0.6);font-size:0.85rem;">
                    <span>🎁</span> Özel hediye ambalajı ile gönderilir
                </div>
                <div style="display:flex;align-items:center;gap:0.75rem;color:rgba(245,240,232,0.6);font-size:0.85rem;">
                    <span>🔒</span> Güvenli SSL ödeme
                </div>
            </div>
        </div>
    `;

    const descTab = document.getElementById('tab-desc');
    if (descTab) descTab.textContent = p.description || 'Bu ürün için açıklama bulunmamaktadır.';

    const detailsTable = document.getElementById('productDetailsTable');
    if (detailsTable) {
        const rows = [
            ['SKU', p.sku || '-'],
            ['Kategori', p.categoryName || '-'],
            ['Marka', p.brandName || '-'],
            ['Fiyat', formatPrice(p.price)],
            ['Stok Durumu', p.stockQty > 0 ? `${p.stockQty} adet` : 'Tükendi'],
            ['Garanti', '2 Yıl'],
        ];
        detailsTable.innerHTML = rows.map(([label, value]) => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
                <td style="padding:0.875rem 1rem;color:rgba(245,240,232,0.5);font-size:0.875rem;text-transform:uppercase;letter-spacing:1px;white-space:nowrap;">${label}</td>
                <td style="padding:0.875rem 1rem;color:rgba(245,240,232,0.8);font-size:0.9rem;">${value}</td>
            </tr>
        `).join('');
    }
}

function addCurrentToCart() {
    if (!currentProduct) return;
    const qty = selectedQty || 1;
    CartManager.add(currentProduct, qty);
}

function buyNow() {
    if (!currentProduct) return;
    CartManager.add(currentProduct, selectedQty || 1);
    CartManager.openCart();
}

function renderRelated(products, currentId) {
    const grid = document.getElementById('relatedProducts');
    if (!grid) return;

    const related = products
        .filter(p => p.id !== currentId)
        .slice(0, 4);

    if (!related.length) {
        grid.parentElement.style.display = 'none';
        return;
    }

    grid.innerHTML = related.map(p => {
        const img = p.imageUrl || FALLBACK_PRODUCTS[0].imageUrl;
        const encoded = encodeURIComponent(JSON.stringify(p));
        return `
            <div class="product-card" onclick="window.location.href='product-detail.html?id=${p.id}'">
                <div class="product-image-wrapper">
                    <img src="${img}" alt="${p.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\'img-placeholder\'>💎</div>'">
                </div>
                <div class="product-info">
                    <div class="product-category">${p.categoryName || 'Takı'}</div>
                    <div class="product-name">${p.name}</div>
                    <div class="product-price">${formatPrice(p.price)}</div>
                    <div class="product-actions">
                        <button class="btn-primary" style="flex:1;padding:0.65rem 1rem;font-size:0.8rem;" onclick="event.stopPropagation();addToCartFromEncoded('${encoded}')">Sepete Ekle</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function addToCartFromEncoded(encoded) {
    try {
        const product = JSON.parse(decodeURIComponent(encoded));
        CartManager.add(product);
    } catch (e) {
        showToast('Hata oluştu', 'error');
    }
}

async function loadProduct() {
    const id = getUrlParam('id');
    if (!id) { window.location.href = 'products.html'; return; }

    let product = null;
    let allProducts = [];

    try {
        const res = await ProductAPI.getById(id);
        product = res.data || res;
    } catch (e) {
        product = FALLBACK_PRODUCTS.find(p => String(p.id) === String(id)) || FALLBACK_PRODUCTS[0];
    }

    renderProduct(product);

    try {
        const allRes = await ProductAPI.getAll();
        allProducts = Array.isArray(allRes) ? allRes : (allRes.data || allRes.content || []);
    } catch (e) {
        allProducts = FALLBACK_PRODUCTS;
    }

    const related = allProducts.filter(p =>
        String(p.id) !== String(id) &&
        p.categoryId === product.categoryId
    );

    renderRelated(related.length ? related : allProducts, product.id);
}

function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    loadProduct();
});

document.addEventListener('cartUpdated', () => {
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(b => { b.textContent = CartManager.getCount(); });
});
