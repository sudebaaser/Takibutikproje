const CART_KEY = 'takibutik_cart';

const CartManager = {
    getItems() {
        return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    },

    saveItems(items) {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
        this._dispatch();
        this._updateBadge();
    },

    getCount() {
        return this.getItems().reduce((sum, item) => sum + item.qty, 0);
    },

    getTotal() {
        return this.getItems().reduce((sum, item) => sum + item.price * item.qty, 0);
    },

    add(product, qty = 1) {
        const items = this.getItems();
        const existing = items.find(i => i.id === product.id);
        if (existing) {
            existing.qty += qty;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                imageUrl: product.imageUrl || '',
                categoryName: product.categoryName || '',
                qty: qty
            });
        }
        this.saveItems(items);
        showToast(`${product.name} sepete eklendi ✦`, 'success');
        this.renderCart();
    },

    remove(id) {
        const items = this.getItems().filter(i => i.id !== id);
        this.saveItems(items);
        this.renderCart();
    },

    updateQty(id, qty) {
        const items = this.getItems();
        const item = items.find(i => i.id === id);
        if (item) {
            item.qty = Math.max(1, qty);
            this.saveItems(items);
            this.renderCart();
        }
    },

    clear() {
        this.saveItems([]);
        this.renderCart();
    },

    _dispatch() {
        document.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: this.getCount(), total: this.getTotal() } }));
    },

    _updateBadge() {
        const badges = document.querySelectorAll('#cartCount');
        badges.forEach(b => { b.textContent = this.getCount(); });
    },

    openCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        if (sidebar) sidebar.classList.add('open');
        if (overlay) overlay.classList.add('visible');
        this.renderCart();
    },

    closeCart() {
        const sidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('cartOverlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('visible');
    },

    renderCart() {
        const itemsContainer = document.getElementById('cartItems');
        const footerContainer = document.getElementById('cartFooter');
        if (!itemsContainer) return;

        const items = this.getItems();

        if (items.length === 0) {
            itemsContainer.innerHTML = `
                <div style="text-align:center;padding:3rem 1rem;color:rgba(245,240,232,0.4);">
                    <div style="font-size:3rem;color:rgba(201,168,76,0.3);margin-bottom:1rem;">🛒</div>
                    <p style="font-family:'Playfair Display',serif;font-size:1.1rem;margin-bottom:0.5rem;color:rgba(245,240,232,0.5);">Sepetiniz boş</p>
                    <p style="font-size:0.85rem;">Koleksiyonlarımıza göz atın</p>
                </div>
            `;
            if (footerContainer) footerContainer.innerHTML = '';
            return;
        }

        itemsContainer.innerHTML = items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                ${item.imageUrl
                    ? `<img src="${item.imageUrl}" alt="${item.name}" class="cart-item-image" onerror="this.style.display='none'">`
                    : `<div class="cart-item-image" style="background:#2A2A2A;display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:rgba(201,168,76,0.3);">💎</div>`
                }
                <div style="flex:1;min-width:0;">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatCurrency(item.price)}</div>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="CartManager.updateQty(${item.id}, ${item.qty - 1})">−</button>
                        <span style="color:rgba(245,240,232,0.8);min-width:24px;text-align:center;">${item.qty}</span>
                        <button class="qty-btn" onclick="CartManager.updateQty(${item.id}, ${item.qty + 1})">+</button>
                    </div>
                    <div style="font-size:0.8rem;color:rgba(245,240,232,0.4);margin-top:0.25rem;">Ara toplam: ${formatCurrency(item.price * item.qty)}</div>
                </div>
                <button onclick="CartManager.remove(${item.id})" style="background:transparent;border:none;color:rgba(245,240,232,0.3);font-size:1.3rem;cursor:pointer;padding:0.25rem;align-self:flex-start;transition:color 0.2s;" onmouseover="this.style.color='#f44336'" onmouseout="this.style.color='rgba(245,240,232,0.3)'">×</button>
            </div>
        `).join('');

        const total = this.getTotal();
        if (footerContainer) {
            footerContainer.innerHTML = `
                <div style="border-top:1px solid rgba(201,168,76,0.2);padding-top:1.5rem;margin-top:1rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
                        <span style="color:rgba(245,240,232,0.6);font-size:0.9rem;">Ara Toplam</span>
                        <span style="color:rgba(245,240,232,0.8);">${formatCurrency(total)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
                        <span style="color:rgba(245,240,232,0.6);font-size:0.9rem;">Kargo</span>
                        <span style="color:#4CAF50;font-size:0.85rem;">Ücretsiz</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.05);">
                        <span style="font-family:'Playfair Display',serif;color:#F5F0E8;font-size:1.1rem;">Toplam</span>
                        <span style="color:#C9A84C;font-size:1.3rem;font-weight:600;">${formatCurrency(total)}</span>
                    </div>
                    <button class="btn-primary" style="width:100%;margin-bottom:0.75rem;" onclick="CartManager.checkout()">Siparişi Tamamla</button>
                    <button class="btn-ghost" style="width:100%;font-size:0.8rem;" onclick="CartManager.clear()">Sepeti Temizle</button>
                </div>
            `;
        }
    },

    checkout() {
        const user = UserStorage.get();
        if (!user) {
            this.closeCart();
            window.location.href = 'auth.html?redirect=checkout';
            return;
        }
        this.closeCart();
        window.location.href = 'checkout.html';
    }
};

function formatCurrency(amount) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

let toastTimer = null;

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}

document.addEventListener('cartUpdated', () => {
    const badges = document.querySelectorAll('#cartCount');
    badges.forEach(b => { b.textContent = CartManager.getCount(); });
});

document.addEventListener('DOMContentLoaded', () => {
    CartManager._updateBadge();
    CartManager.renderCart();
});
