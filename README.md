# TakıButik — Mücevher Butik E-Ticaret Platformu

TakıButik, takı satan bir butik için geliştirilmiş tam yığın (full-stack) bir e-ticaret platformudur. Spring Boot 3 tabanlı RESTful backend, PostgreSQL veritabanı ve Shopify ilhamlı premium bir frontend arayüzünden oluşmaktadır.

---

## Teknoloji Yığını

| Katman | Teknoloji |
|---|---|
| Backend Çerçevesi | Spring Boot 3.3.5 |
| ORM | Spring Data JPA + Hibernate |
| Veritabanı | PostgreSQL 16 (Docker) |
| Güvenlik | Spring Security 6 + JWT (jjwt 0.12.6) |
| Şema Yönetimi | Flyway |
| Validasyon | Spring Boot Validation (Jakarta) |
| Build Aracı | Maven |
| Frontend | HTML5 + Vanilla CSS + Vanilla JavaScript |
| Konteyner | Docker + Docker Compose |
| API Dökümantasyonu | Springdoc OpenAPI (Swagger UI) |
| Java Sürümü | Java 17 |

---

## Proje Yapısı

```
TakiButikProjesi/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/takibutik/
│       │   │   ├── TakiButikApplication.java
│       │   │   ├── entity/          ← JPA varlık sınıfları
│       │   │   ├── repository/      ← Spring Data JPA repository'leri
│       │   │   ├── service/         ← İş mantığı katmanı
│       │   │   ├── controller/      ← REST API endpoint'leri
│       │   │   ├── dto/             ← Request/Response DTO'ları
│       │   │   │   ├── request/
│       │   │   │   └── response/
│       │   │   ├── exception/       ← Global hata yönetimi
│       │   │   └── security/        ← JWT + Spring Security konfigürasyonu
│       │   └── resources/
│       │       ├── application.properties
│       │       └── db/migration/V1__init_schema.sql
│       └── test/
├── frontend/
│   ├── index.html           ← Ana sayfa
│   ├── products.html        ← Ürün listesi
│   ├── product-detail.html  ← Ürün detay
│   ├── auth.html            ← Giriş/Kayıt
│   ├── admin.html           ← Admin paneli
│   ├── css/main.css
│   └── js/
│       ├── api.js
│       ├── auth.js
│       ├── cart.js
│       ├── main.js
│       └── products.js
├── docker-compose.yml
└── README.md
```

---

## Veritabanı Şeması (3NF)

```
roles ◄──────────────────── user_roles ────────────────► users
addresses ◄─── suppliers                                    │
addresses ◄─── customers ◄──────────────────────────────────┘
categories (öz-referans)
brands
products ────────► brand, category, supplier
product_images ──► products
orders ──────────► customers
order_items ─────► orders, products
payments ────────► orders (1:1)
```

---

## Kurulum ve Çalıştırma

### Ön Koşullar

- Java 17+
- Maven 3.8+
- Docker Desktop ([İndirme](https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe))

### 1. Depoyu İndirin

```bash
git clone <repo-url>
cd TakiButikProjesi
```

### 2. PostgreSQL'i Docker ile Başlatın

```bash
docker-compose up -d
```

Doğrulama:
```bash
docker ps
# takibutik-postgres: Up (healthy)
```

### 3. Backend'i Başlatın

```bash
cd backend
mvn spring-boot:run
```

Backend: http://localhost:8080  
Swagger UI: http://localhost:8080/swagger-ui.html  
Health Check: http://localhost:8080/actuator/health

### 4. Frontend'i Başlatın

```bash
cd frontend
npx -y serve -p 3000
```

Frontend: http://localhost:3000

---

## API Endpoint'leri

### Kimlik Doğrulama (Auth) — Herkese Açık
```
POST /api/auth/register    ← Kullanıcı kaydı
POST /api/auth/login       ← Giriş (JWT token alınır)
```

### Ürünler — GET herkese açık, yazma işlemleri ADMIN gerektirir
```
GET    /api/products
GET    /api/products/{id}
GET    /api/products/category/{categoryId}
GET    /api/products/brand/{brandId}
GET    /api/products/search?name=kolye
GET    /api/products/price-range?min=100&max=1000
GET    /api/products/latest
POST   /api/products          ← ADMIN
PUT    /api/products/{id}     ← ADMIN
DELETE /api/products/{id}     ← ADMIN
```

### Siparişler — USER + ADMIN
```
GET  /api/orders              ← ADMIN
GET  /api/orders/{id}
GET  /api/orders/customer/{customerId}
POST /api/orders
PUT  /api/orders/{id}/status  ← ADMIN
```

### Ödemeler — USER + ADMIN
```
POST /api/payments
GET  /api/payments/order/{orderId}
GET  /api/payments            ← ADMIN
```

### Tedarikçiler — ADMIN
```
GET    /api/suppliers
GET    /api/suppliers/{id}
POST   /api/suppliers
PUT    /api/suppliers/{id}
DELETE /api/suppliers/{id}
```

### Müşteriler
```
GET    /api/customers          ← ADMIN
GET    /api/customers/{id}
GET    /api/customers/top-buyers ← ADMIN
POST   /api/customers
PUT    /api/customers/{id}     ← ADMIN
DELETE /api/customers/{id}     ← ADMIN
```

---

## Güvenlik

### Rol Tabanlı Erişim Kontrolü (RBAC)

| Rol | İzinler |
|---|---|
| `USER` | GET istekleri (tüm kaynaklar) + sipariş oluşturma + ödeme yapma |
| `ADMIN` | Tüm CRUD işlemleri (POST, PUT, DELETE) |

### Güvenlik Önlemleri

| Tehdit | Önlem |
|---|---|
| SQL Injection | Spring Data JPA PreparedStatement (parametreli sorgular) |
| XSS | `X-XSS-Protection` header + `Content-Security-Policy` |
| CSRF | JWT stateless — CSRF devre dışı |
| Brute Force | JWT süresi (24 saat) |
| Şifre Güvenliği | BCrypt (strength: 12) |
| Clickjacking | `X-Frame-Options: DENY` |
| MIME Sniffing | `X-Content-Type-Options: nosniff` |
| CORS | Yalnızca `http://localhost:3000` kaynağından izin |

---

## Ödeme İşlemi ve Transaction

`PaymentService.processPayment()` metodu `@Transactional(rollbackFor = Exception.class)` anotasyonu ile korunmaktadır. Ödeme işlemi başarısız olursa:

1. Ödeme kaydı `FAILED` olarak güncellenir
2. Tüm değişiklikler otomatik olarak geri alınır (rollback)
3. Sipariş durumu değişmeden kalır

---

## Varsayılan Veriler

Uygulama ilk başlatıldığında Flyway migration aşağıdaki seed verilerini otomatik olarak ekler:

- **Roller:** USER, ADMIN
- **Kategoriler:** Kolye, Yüzük, Küpe, Bileklik, Set
- **Markalar:** AltınÇağ, GümüşSanat, DiamondLux, PearlBay
- **Tedarikçiler:** 2 tedarikçi
- **Ürünler:** 10 örnek ürün

---

## Test

```bash
cd backend
mvn test
```

---

## pgAdmin (Opsiyonel)

Tarayıcıda: http://localhost:5050

| Parametre | Değer |
|---|---|
| E-posta | admin@takibutik.com |
| Şifre | admin123 |
| DB Host | takibutik-postgres |
| DB Port | 5432 |
| DB Adı | takibutik_db |
| Kullanıcı | takibutik_user |
| DB Şifresi | TakiButik@2024! |

---

## Geliştirici Notları

- Flyway migration dosyası: `backend/src/main/resources/db/migration/V1__init_schema.sql`
- JWT token süresi: 24 saat (application.properties'den değiştirilebilir)
- CORS ayarları: `SecurityConfig.corsConfigurationSource()` metodunda
- Ürün görselleri: Unsplash CDN URL'leri kullanılmaktadır

---

*TakıButik — Her takı, bir hikaye anlatır.*
