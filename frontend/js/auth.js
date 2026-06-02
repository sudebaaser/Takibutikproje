const AuthManager = {
    isLoggedIn() {
        return !!TokenStorage.get() && !!UserStorage.get();
    },

    getCurrentUser() {
        return UserStorage.get();
    },

    isAdmin() {
        const user = this.getCurrentUser();
        if (!user) return false;
        const roles = user.roles || user.role || [];
        if (Array.isArray(roles)) return roles.includes('ADMIN') || roles.includes('ROLE_ADMIN');
        if (typeof roles === 'string') return roles === 'ADMIN' || roles === 'ROLE_ADMIN';
        return false;
    },

    async login(username, password) {
        const response = await AuthAPI.login({ username, password });
        const payload = response.data || response;
        const token = payload.token || payload.accessToken || payload.jwt;
        const user = { username: payload.username, email: payload.email, roles: payload.roles || [] };
        if (token) TokenStorage.set(token);
        UserStorage.set(user);
        document.dispatchEvent(new CustomEvent('authChanged'));
        return payload;
    },

    async register(username, email, password) {
        const response = await AuthAPI.register({ username, email, password });
        const payload = response.data || response;
        const token = payload.token || payload.accessToken || payload.jwt;
        const user = { username: payload.username, email: payload.email, roles: payload.roles || [] };
        if (token) TokenStorage.set(token);
        UserStorage.set(user);
        document.dispatchEvent(new CustomEvent('authChanged'));
        return payload;
    },

    logout() {
        TokenStorage.remove();
        UserStorage.remove();
        document.dispatchEvent(new CustomEvent('authChanged'));
        if (!window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        } else {
            this.updateNavbar();
        }
    },

    updateNavbar() {
        const authNav = document.getElementById('authNav');
        if (!authNav) return;

        if (this.isLoggedIn()) {
            const user = this.getCurrentUser();
            const displayName = user.username || user.name || user.email || 'Kullanıcı';
            authNav.innerHTML = `
                <div style="display:flex;align-items:center;gap:0.75rem;">
                    ${this.isAdmin() ? `<a href="admin.html" style="color:#C9A84C;font-size:0.8rem;text-transform:uppercase;letter-spacing:1px;text-decoration:none;border:1px solid rgba(201,168,76,0.3);padding:0.4rem 0.875rem;border-radius:4px;transition:all 0.2s;" onmouseover="this.style.background='rgba(201,168,76,0.1)'" onmouseout="this.style.background='transparent'">Admin</a>` : ''}
                    <span style="color:rgba(245,240,232,0.6);font-size:0.85rem;">Merhaba, <strong style="color:#C9A84C;">${displayName}</strong></span>
                    <button onclick="AuthManager.logout()" style="background:transparent;border:1px solid rgba(245,240,232,0.2);color:rgba(245,240,232,0.6);padding:0.4rem 0.875rem;cursor:pointer;border-radius:4px;font-size:0.8rem;transition:all 0.2s;" onmouseover="this.style.borderColor='#f44336';this.style.color='#f44336'" onmouseout="this.style.borderColor='rgba(245,240,232,0.2)';this.style.color='rgba(245,240,232,0.6)'">Çıkış</button>
                </div>
            `;
        } else {
            authNav.innerHTML = `
                <a href="auth.html" style="color:rgba(245,240,232,0.7);font-size:0.85rem;text-transform:uppercase;letter-spacing:1px;text-decoration:none;transition:color 0.2s;" onmouseover="this.style.color='#C9A84C'" onmouseout="this.style.color='rgba(245,240,232,0.7)'">Giriş Yap</a>
            `;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    AuthManager.updateNavbar();
});

document.addEventListener('authChanged', () => {
    AuthManager.updateNavbar();
});
