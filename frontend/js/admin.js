function formatPrice(price) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
}

function formatDate(dateStr) {
    if (!dateStr) return '—';
    try {
        return new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(dateStr));
    } catch (e) { return dateStr; }
}

function showSection(name) {
    document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));

    const section = document.getElementById(`section-${name}`);
    if (section) section.classList.add('active');

    const clickedNav = event ? event.currentTarget : null;
    if (clickedNav) clickedNav.classList.add('active');

    const loaders = {
        products: loadAdminProducts,
        orders: loadAdminOrders,
        payments: loadAdminPayments,
        customers: loadAdminCustomers,
        suppliers: loadAdminSuppliers,
        categories: loadAdminCategories
    };

    if (loaders[name]) loaders[name]();
}

function openModal(id) {
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
}

function showModalAlert(containerId, message, type = 'danger') {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = `<div class="${type === 'success' ? 'success-alert' : 'danger-alert'}" style="margin-bottom:1rem;">${message}</div>`;
}

function clearModalAlert(containerId) {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = '';
}

function getStatusBadge(status) {
    const map = {
        'PENDING': 'badge-pending',
        'CONFIRMED': 'badge-confirmed',
        'COMPLETED': 'badge-completed',
        'CANCELLED': 'badge-cancelled',
        'SUCCESS': 'badge-completed',
        'FAILED': 'badge-cancelled'
    };
    const cls = map[status] || 'badge-pending';
    const labels = {
        'PENDING': 'Bekliyor',
        'CONFIRMED': 'Onaylandı',
        'COMPLETED': 'Tamamlandı',
        'CANCELLED': 'İptal',
        'SUCCESS': 'Başarılı',
        'FAILED': 'Başarısız'
    };
    return `<span class="status-badge ${cls}">${labels[status] || status}</span>`;
}

async function loadDashboard() {
    const dateEl = document.getElementById('dashboardDate');
    if (dateEl) {
        dateEl.textContent = new Intl.DateTimeFormat('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date());
    }

    try {
        const [products, orders, customers, payments] = await Promise.allSettled([
            ProductAPI.getAll(),
            OrderAPI.getAll(),
            CustomerAPI.getAll(),
            PaymentAPI.getAll()
        ]);

        const productList = products.status === 'fulfilled' ? (Array.isArray(products.value) ? products.value : products.value.data || []) : [];
        const orderList = orders.status === 'fulfilled' ? (Array.isArray(orders.value) ? orders.value : orders.value.data || []) : [];
        const customerList = customers.status === 'fulfilled' ? (Array.isArray(customers.value) ? customers.value : customers.value.data || []) : [];
        const paymentList = payments.status === 'fulfilled' ? (Array.isArray(payments.value) ? payments.value : payments.value.data || []) : [];

        const revenue = paymentList.filter(p => p.status === 'SUCCESS' || p.status === 'COMPLETED').reduce((sum, p) => sum + (p.amount || 0), 0);

        const sp = document.getElementById('statProducts');
        const so = document.getElementById('statOrders');
        const sc = document.getElementById('statCustomers');
        const sr = document.getElementById('statRevenue');

        if (sp) sp.textContent = productList.length;
        if (so) so.textContent = orderList.length;
        if (sc) sc.textContent = customerList.length;
        if (sr) sr.textContent = revenue > 0 ? formatPrice(revenue) : '—';

        const recentEl = document.getElementById('recentOrders');
        if (recentEl) {
            const recent = orderList.slice(0, 5);
            recentEl.innerHTML = recent.length ? recent.map(o => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:0.75rem 0;border-bottom:1px solid rgba(255,255,255,0.05);">
                    <div>
                        <div style="color:#F5F0E8;font-size:0.9rem;">#${o.id}</div>
                        <div style="color:rgba(245,240,232,0.4);font-size:0.8rem;">${formatDate(o.orderDate || o.createdAt)}</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="color:#C9A84C;font-size:0.9rem;">${formatPrice(o.totalAmount || 0)}</div>
                        ${getStatusBadge(o.status || 'PENDING')}
                    </div>
                </div>
            `).join('') : '<p style="color:rgba(245,240,232,0.3);text-align:center;padding:2rem;">Sipariş bulunamadı</p>';
        }

        const topEl = document.getElementById('topCustomers');
        if (topEl) {
            const topCustomers = customerList.slice(0, 5);
            topEl.innerHTML = topCustomers.length ? topCustomers.map((c, i) => `
                <div style="display:flex;align-items:center;gap:1rem;padding:0.75rem 0;border-bottom:1px solid rgba(255,255,255,0.05);">
                    <div style="width:28px;height:28px;border-radius:50%;background:rgba(201,168,76,0.15);border:1px solid rgba(201,168,76,0.3);display:flex;align-items:center;justify-content:center;color:#C9A84C;font-size:0.8rem;font-weight:600;flex-shrink:0;">${i + 1}</div>
                    <div style="flex:1;">
                        <div style="color:#F5F0E8;font-size:0.9rem;">${c.firstName || c.name || 'Müşteri'} ${c.lastName || ''}</div>
                        <div style="color:rgba(245,240,232,0.4);font-size:0.8rem;">${c.email || '—'}</div>
                    </div>
                </div>
            `).join('') : '<p style="color:rgba(245,240,232,0.3);text-align:center;padding:2rem;">Müşteri bulunamadı</p>';
        }

    } catch (e) {
        console.error('Dashboard yüklenemedi:', e);
    }
}

async function loadAdminProducts() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:2rem;"><div class="loading-spinner" style="margin:0 auto;"></div></td></tr>';
    try {
        const res = await ProductAPI.getAll();
        const products = Array.isArray(res) ? res : (res.data || res.content || []);
        tbody.innerHTML = products.length ? products.map(p => `
            <tr>
                <td>${p.id}</td>
                <td style="font-family:'Playfair Display',serif;color:#F5F0E8;">${p.name}</td>
                <td>${p.categoryName || p.categoryId || '—'}</td>
                <td>${p.brandName || p.brandId || '—'}</td>
                <td style="color:#C9A84C;">${formatPrice(p.price)}</td>
                <td>${p.stockQty > 0 ? `<span class="stock-badge in-stock">${p.stockQty}</span>` : '<span class="stock-badge out-of-stock">0</span>'}</td>
                <td style="display:flex;gap:0.5rem;">
                    <button class="admin-action-btn" onclick="editProduct(${p.id})">Düzenle</button>
                    <button class="admin-action-btn danger" onclick="deleteProduct(${p.id})">Sil</button>
                </td>
            </tr>
        `).join('') : '<tr><td colspan="7" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Ürün bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:#f44336;">Yüklenemedi: ${e.message}</td></tr>`;
    }
}

async function loadAdminCategories() {
    const tbody = document.getElementById('categoriesTableBody');
    if (!tbody) return;
    try {
        const res = await CategoryAPI.getAll();
        const cats = Array.isArray(res) ? res : (res.data || []);
        tbody.innerHTML = cats.length ? cats.map(c => `
            <tr>
                <td>${c.id}</td>
                <td style="color:#F5F0E8;">${c.name || c.categoryName}</td>
                <td>${c.productCount || '—'}</td>
            </tr>
        `).join('') : '<tr><td colspan="3" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Kategori bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Yüklenemedi</td></tr>`;
    }
}

async function loadAdminOrders() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;"><div class="loading-spinner" style="margin:0 auto;"></div></td></tr>';
    try {
        const res = await OrderAPI.getAll();
        const orders = Array.isArray(res) ? res : (res.data || res.content || []);
        tbody.innerHTML = orders.length ? orders.map(o => `
            <tr>
                <td>#${o.id}</td>
                <td style="color:#F5F0E8;">${o.customerName || o.customerId || '—'}</td>
                <td style="color:rgba(245,240,232,0.6);">${formatDate(o.orderDate || o.createdAt)}</td>
                <td style="color:#C9A84C;">${formatPrice(o.totalAmount || 0)}</td>
                <td>${getStatusBadge(o.status)}</td>
                <td>
                    <select class="sort-select" style="padding:0.3rem 0.5rem;font-size:0.8rem;" onchange="updateOrderStatus(${o.id}, this.value)">
                        <option value="PENDING" ${o.status==='PENDING'?'selected':''}>Bekliyor</option>
                        <option value="CONFIRMED" ${o.status==='CONFIRMED'?'selected':''}>Onaylandı</option>
                        <option value="COMPLETED" ${o.status==='COMPLETED'?'selected':''}>Tamamlandı</option>
                        <option value="CANCELLED" ${o.status==='CANCELLED'?'selected':''}>İptal</option>
                    </select>
                </td>
            </tr>
        `).join('') : '<tr><td colspan="6" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Sipariş bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:#f44336;">Yüklenemedi: ${e.message}</td></tr>`;
    }
}

async function updateOrderStatus(id, status) {
    try {
        await OrderAPI.updateStatus(id, status);
        showToast('Sipariş durumu güncellendi ✦', 'success');
    } catch (e) {
        showToast('Güncelleme başarısız: ' + e.message, 'error');
    }
}

async function loadAdminPayments() {
    const tbody = document.getElementById('paymentsTableBody');
    if (!tbody) return;
    try {
        const res = await PaymentAPI.getAll();
        const payments = Array.isArray(res) ? res : (res.data || []);
        tbody.innerHTML = payments.length ? payments.map(p => `
            <tr>
                <td>#${p.id}</td>
                <td>#${p.orderId || '—'}</td>
                <td style="color:#C9A84C;">${formatPrice(p.amount || 0)}</td>
                <td>${p.paymentMethod || p.method || '—'}</td>
                <td>${getStatusBadge(p.status)}</td>
                <td style="color:rgba(245,240,232,0.6);">${formatDate(p.paymentDate || p.createdAt)}</td>
            </tr>
        `).join('') : '<tr><td colspan="6" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Ödeme bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Yüklenemedi</td></tr>';
    }
}

async function loadAdminCustomers() {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;"><div class="loading-spinner" style="margin:0 auto;"></div></td></tr>';
    try {
        const res = await CustomerAPI.getAll();
        const customers = Array.isArray(res) ? res : (res.data || []);
        tbody.innerHTML = customers.length ? customers.map(c => `
            <tr>
                <td>${c.id}</td>
                <td style="color:#F5F0E8;">${c.firstName || ''} ${c.lastName || c.name || '—'}</td>
                <td>${c.email || '—'}</td>
                <td>${c.phone || c.phoneNumber || '—'}</td>
                <td>${c.city || '—'}</td>
                <td style="display:flex;gap:0.5rem;">
                    <button class="admin-action-btn" onclick="editCustomer(${c.id})">Düzenle</button>
                    <button class="admin-action-btn danger" onclick="deleteCustomer(${c.id})">Sil</button>
                </td>
            </tr>
        `).join('') : '<tr><td colspan="6" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Müşteri bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:#f44336;">Yüklenemedi: ${e.message}</td></tr>`;
    }
}

async function loadAdminSuppliers() {
    const tbody = document.getElementById('suppliersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;"><div class="loading-spinner" style="margin:0 auto;"></div></td></tr>';
    try {
        const res = await SupplierAPI.getAll();
        const suppliers = Array.isArray(res) ? res : (res.data || []);
        tbody.innerHTML = suppliers.length ? suppliers.map(s => `
            <tr>
                <td>${s.id}</td>
                <td style="color:#F5F0E8;">${s.name || s.companyName || '—'}</td>
                <td>${s.contactPerson || s.contactName || '—'}</td>
                <td>${s.email || '—'}</td>
                <td>${s.phone || s.phoneNumber || '—'}</td>
                <td style="display:flex;gap:0.5rem;">
                    <button class="admin-action-btn" onclick="editSupplier(${s.id})">Düzenle</button>
                    <button class="admin-action-btn danger" onclick="deleteSupplier(${s.id})">Sil</button>
                </td>
            </tr>
        `).join('') : '<tr><td colspan="6" style="text-align:center;padding:2rem;color:rgba(245,240,232,0.3);">Tedarikçi bulunamadı</td></tr>';
    } catch (e) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:#f44336;">Yüklenemedi: ${e.message}</td></tr>`;
    }
}

function openProductModal(product = null) {
    clearModalAlert('productModalAlert');
    document.getElementById('productId').value = product ? product.id : '';
    document.getElementById('productModalTitle').textContent = product ? 'Ürün Düzenle' : 'Yeni Ürün';
    document.getElementById('productName').value = product ? product.name : '';
    document.getElementById('productSku').value = product ? (product.sku || '') : '';
    document.getElementById('productPrice').value = product ? product.price : '';
    document.getElementById('productStock').value = product ? product.stockQty : '';
    document.getElementById('productCategoryId').value = product ? (product.categoryId || '') : '';
    document.getElementById('productBrandId').value = product ? (product.brandId || '') : '';
    document.getElementById('productImageUrl').value = product ? (product.imageUrl || '') : '';
    document.getElementById('productDescription').value = product ? (product.description || '') : '';
    openModal('productModal');
}

async function editProduct(id) {
    try {
        const res = await ProductAPI.getById(id);
        const product = res.data || res;
        openProductModal(product);
    } catch (e) {
        showToast('Ürün yüklenemedi', 'error');
    }
}

async function saveProduct() {
    clearModalAlert('productModalAlert');
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const stockQty = parseInt(document.getElementById('productStock').value);

    if (!name || isNaN(price)) {
        showModalAlert('productModalAlert', 'Ürün adı ve fiyat zorunludur.');
        return;
    }

    const data = {
        name,
        sku: document.getElementById('productSku').value.trim() || null,
        price,
        stockQty: isNaN(stockQty) ? 0 : stockQty,
        categoryId: parseInt(document.getElementById('productCategoryId').value) || null,
        brandId: parseInt(document.getElementById('productBrandId').value) || null,
        imageUrl: document.getElementById('productImageUrl').value.trim() || null,
        description: document.getElementById('productDescription').value.trim() || null
    };

    const btn = document.getElementById('productSaveBtn');
    btn.disabled = true;
    btn.textContent = 'Kaydediliyor...';

    try {
        if (id) {
            await ProductAPI.update(id, data);
            showToast('Ürün güncellendi ✦', 'success');
        } else {
            await ProductAPI.create(data);
            showToast('Ürün eklendi ✦', 'success');
        }
        closeModal('productModal');
        loadAdminProducts();
    } catch (e) {
        showModalAlert('productModalAlert', e.message || 'Kayıt başarısız.');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Kaydet';
    }
}

async function deleteProduct(id) {
    if (!confirm('Bu ürünü silmek istediğinizden emin misiniz?')) return;
    try {
        await ProductAPI.delete(id);
        showToast('Ürün silindi', 'success');
        loadAdminProducts();
    } catch (e) {
        showToast('Silinemedi: ' + e.message, 'error');
    }
}

function openCustomerModal(customer = null) {
    clearModalAlert('customerModalAlert');
    document.getElementById('customerId').value = customer ? customer.id : '';
    document.getElementById('customerModalTitle').textContent = customer ? 'Müşteri Düzenle' : 'Yeni Müşteri';
    document.getElementById('customerFirstName').value = customer ? (customer.firstName || '') : '';
    document.getElementById('customerLastName').value = customer ? (customer.lastName || '') : '';
    document.getElementById('customerEmail').value = customer ? (customer.email || '') : '';
    document.getElementById('customerPhone').value = customer ? (customer.phone || customer.phoneNumber || '') : '';
    document.getElementById('customerCity').value = customer ? (customer.city || '') : '';
    openModal('customerModal');
}

async function editCustomer(id) {
    try {
        const res = await CustomerAPI.getById(id);
        openCustomerModal(res.data || res);
    } catch (e) {
        showToast('Müşteri yüklenemedi', 'error');
    }
}

async function saveCustomer() {
    clearModalAlert('customerModalAlert');
    const id = document.getElementById('customerId').value;
    const firstName = document.getElementById('customerFirstName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();

    if (!firstName || !email) {
        showModalAlert('customerModalAlert', 'Ad ve e-posta zorunludur.');
        return;
    }

    const data = {
        firstName,
        lastName: document.getElementById('customerLastName').value.trim(),
        email,
        phone: document.getElementById('customerPhone').value.trim() || null,
        city: document.getElementById('customerCity').value.trim() || null
    };

    const btn = document.getElementById('customerSaveBtn');
    btn.disabled = true;
    btn.textContent = 'Kaydediliyor...';

    try {
        if (id) {
            await CustomerAPI.update(id, data);
            showToast('Müşteri güncellendi ✦', 'success');
        } else {
            await CustomerAPI.create(data);
            showToast('Müşteri eklendi ✦', 'success');
        }
        closeModal('customerModal');
        loadAdminCustomers();
    } catch (e) {
        showModalAlert('customerModalAlert', e.message || 'Kayıt başarısız.');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Kaydet';
    }
}

async function deleteCustomer(id) {
    if (!confirm('Bu müşteriyi silmek istediğinizden emin misiniz?')) return;
    try {
        await CustomerAPI.delete(id);
        showToast('Müşteri silindi', 'success');
        loadAdminCustomers();
    } catch (e) {
        showToast('Silinemedi: ' + e.message, 'error');
    }
}

function openSupplierModal(supplier = null) {
    clearModalAlert('supplierModalAlert');
    document.getElementById('supplierId').value = supplier ? supplier.id : '';
    document.getElementById('supplierModalTitle').textContent = supplier ? 'Tedarikçi Düzenle' : 'Yeni Tedarikçi';
    document.getElementById('supplierName').value = supplier ? (supplier.name || supplier.companyName || '') : '';
    document.getElementById('supplierContact').value = supplier ? (supplier.contactPerson || supplier.contactName || '') : '';
    document.getElementById('supplierEmail').value = supplier ? (supplier.email || '') : '';
    document.getElementById('supplierPhone').value = supplier ? (supplier.phone || supplier.phoneNumber || '') : '';
    openModal('supplierModal');
}

async function editSupplier(id) {
    try {
        const res = await SupplierAPI.getById(id);
        openSupplierModal(res.data || res);
    } catch (e) {
        showToast('Tedarikçi yüklenemedi', 'error');
    }
}

async function saveSupplier() {
    clearModalAlert('supplierModalAlert');
    const id = document.getElementById('supplierId').value;
    const name = document.getElementById('supplierName').value.trim();

    if (!name) {
        showModalAlert('supplierModalAlert', 'Firma adı zorunludur.');
        return;
    }

    const data = {
        name,
        contactPerson: document.getElementById('supplierContact').value.trim() || null,
        email: document.getElementById('supplierEmail').value.trim() || null,
        phone: document.getElementById('supplierPhone').value.trim() || null
    };

    const btn = document.getElementById('supplierSaveBtn');
    btn.disabled = true;
    btn.textContent = 'Kaydediliyor...';

    try {
        if (id) {
            await SupplierAPI.update(id, data);
            showToast('Tedarikçi güncellendi ✦', 'success');
        } else {
            await SupplierAPI.create(data);
            showToast('Tedarikçi eklendi ✦', 'success');
        }
        closeModal('supplierModal');
        loadAdminSuppliers();
    } catch (e) {
        showModalAlert('supplierModalAlert', e.message || 'Kayıt başarısız.');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Kaydet';
    }
}

async function deleteSupplier(id) {
    if (!confirm('Bu tedarikçiyi silmek istediğinizden emin misiniz?')) return;
    try {
        await SupplierAPI.delete(id);
        showToast('Tedarikçi silindi', 'success');
        loadAdminSuppliers();
    } catch (e) {
        showToast('Silinemedi: ' + e.message, 'error');
    }
}

document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.classList.remove('open');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    loadDashboard();
});
