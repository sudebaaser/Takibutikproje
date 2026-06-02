const API_BASE = 'http://localhost:8080/api';

const TokenStorage = {
    get: () => localStorage.getItem('takibutik_token'),
    set: (token) => localStorage.setItem('takibutik_token', token),
    remove: () => localStorage.removeItem('takibutik_token')
};

const UserStorage = {
    get: () => JSON.parse(localStorage.getItem('takibutik_user') || 'null'),
    set: (user) => localStorage.setItem('takibutik_user', JSON.stringify(user)),
    remove: () => localStorage.removeItem('takibutik_user')
};

function getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = TokenStorage.get();
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
}

async function request(url, options = {}) {
    const config = { ...options, headers: { ...getHeaders(), ...(options.headers || {}) } };
    const response = await fetch(url, config);
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'İstek başarısız' }));
        throw new Error(error.message || `HTTP ${response.status}`);
    }
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
        return response.json();
    }
    return response.text();
}

const ProductAPI = {
    getAll: () => request(`${API_BASE}/products`),
    getById: (id) => request(`${API_BASE}/products/${id}`),
    getByCategory: (id) => request(`${API_BASE}/products/category/${id}`),
    getByBrand: (id) => request(`${API_BASE}/products/brand/${id}`),
    search: (name) => request(`${API_BASE}/products/search?name=${encodeURIComponent(name)}`),
    getPriceRange: (min, max) => request(`${API_BASE}/products/price-range?min=${min}&max=${max}`),
    getLatest: (count = 8) => request(`${API_BASE}/products/latest?count=${count}`),
    create: (data) => request(`${API_BASE}/products`, { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => request(`${API_BASE}/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`${API_BASE}/products/${id}`, { method: 'DELETE' })
};

const AuthAPI = {
    login: (data) => request(`${API_BASE}/auth/login`, { method: 'POST', body: JSON.stringify(data) }),
    register: (data) => request(`${API_BASE}/auth/register`, { method: 'POST', body: JSON.stringify(data) })
};

const OrderAPI = {
    create: (data) => request(`${API_BASE}/orders`, { method: 'POST', body: JSON.stringify(data) }),
    getAll: () => request(`${API_BASE}/orders`),
    getById: (id) => request(`${API_BASE}/orders/${id}`),
    getByCustomer: (id) => request(`${API_BASE}/orders/customer/${id}`),
    updateStatus: (id, status) => request(`${API_BASE}/orders/${id}/status?status=${status}`, { method: 'PUT' })
};

const PaymentAPI = {
    process: (data) => request(`${API_BASE}/payments`, { method: 'POST', body: JSON.stringify(data) }),
    getAll: () => request(`${API_BASE}/payments`),
    getByOrder: (orderId) => request(`${API_BASE}/payments/order/${orderId}`)
};

const CustomerAPI = {
    getAll: () => request(`${API_BASE}/customers`),
    getById: (id) => request(`${API_BASE}/customers/${id}`),
    getTopBuyers: () => request(`${API_BASE}/customers/top-buyers`),
    create: (data) => request(`${API_BASE}/customers`, { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => request(`${API_BASE}/customers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`${API_BASE}/customers/${id}`, { method: 'DELETE' })
};

const SupplierAPI = {
    getAll: () => request(`${API_BASE}/suppliers`),
    getById: (id) => request(`${API_BASE}/suppliers/${id}`),
    create: (data) => request(`${API_BASE}/suppliers`, { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => request(`${API_BASE}/suppliers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => request(`${API_BASE}/suppliers/${id}`, { method: 'DELETE' })
};

const CategoryAPI = {
    getAll: () => request(`${API_BASE}/categories`),
    getById: (id) => request(`${API_BASE}/categories/${id}`)
};

const BrandAPI = {
    getAll: () => request(`${API_BASE}/brands`),
    getById: (id) => request(`${API_BASE}/brands/${id}`)
};
