CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_roles (
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE addresses (
    id BIGSERIAL PRIMARY KEY,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) NOT NULL
);

CREATE TABLE suppliers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    address_id BIGINT REFERENCES addresses(id)
);

CREATE TABLE categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    parent_id BIGINT REFERENCES categories(id)
);

CREATE TABLE brands (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    country_of_origin VARCHAR(100)
);

CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(12, 2) NOT NULL,
    stock_qty INTEGER NOT NULL DEFAULT 0,
    sku VARCHAR(100) UNIQUE,
    brand_id BIGINT REFERENCES brands(id),
    category_id BIGINT REFERENCES categories(id),
    supplier_id BIGINT REFERENCES suppliers(id),
    image_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_images (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    image_url VARCHAR(500) NOT NULL,
    is_primary BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE customers (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(50),
    address_id BIGINT REFERENCES addresses(id)
);

CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT NOT NULL REFERENCES customers(id),
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    total_amount NUMERIC(12, 2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id BIGINT NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL,
    unit_price NUMERIC(12, 2) NOT NULL
);

CREATE TABLE payments (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL UNIQUE REFERENCES orders(id),
    amount NUMERIC(12, 2) NOT NULL,
    method VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    transaction_ref VARCHAR(255),
    paid_at TIMESTAMP
);

INSERT INTO roles (name) VALUES ('USER'), ('ADMIN');

INSERT INTO categories (name, parent_id) VALUES
    ('Kolye', NULL),
    ('Yüzük', NULL),
    ('Küpe', NULL),
    ('Bileklik', NULL),
    ('Set', NULL);

INSERT INTO brands (name, country_of_origin) VALUES
    ('AltınÇağ', 'Türkiye'),
    ('GümüşSanat', 'Türkiye'),
    ('DiamondLux', 'İtalya'),
    ('PearlBay', 'Japonya');

INSERT INTO addresses (street, city, state, postal_code, country) VALUES
    ('Kuyumcular Çarşısı No:1', 'İstanbul', 'Fatih', '34000', 'Türkiye'),
    ('Mücevher Sokak No:15', 'İzmir', 'Konak', '35000', 'Türkiye');

INSERT INTO suppliers (name, contact_name, phone, email, address_id) VALUES
    ('AltınÇağ Tedarik A.Ş.', 'Ahmet Yılmaz', '+90-212-555-0101', 'ahmet@altincag.com', 1),
    ('GümüşSanat Ltd.', 'Fatma Kaya', '+90-232-555-0202', 'fatma@gumus-sanat.com', 2);

INSERT INTO products (name, description, price, stock_qty, sku, brand_id, category_id, supplier_id, image_url) VALUES
    ('14 Ayar Altın Kalp Kolye', '45cm ince zincir üzerinde zarif kalp uçlu, 14 ayar sarı altın kolye. Günlük kullanıma uygun, şıklığı her ortama taşır.', 1250.00, 15, 'ALT-KLY-001', 1, 1, 1, 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80'),
    ('925 Ayar Gümüş Taş Yüzük', 'El yapımı, beyaz zirkon taş kakmalı 925 ayar gümüş yüzük. Tüm bedenlere uyar.', 380.00, 30, 'GUM-YUZ-001', 2, 2, 2, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80'),
    ('Pırlanta Solitaire Küpe', '0.3 karat toplam pırlanta ağırlığında, 18 ayar beyaz altın solitaire küpe. Sertifikalı taş.', 4800.00, 5, 'PIR-KUP-001', 3, 3, 1, 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80'),
    ('Doğal İnci Bileklik', 'Japonya kaynaklı doğal tatlı su incileri ile el işçiliği bileklik. Ayarlanabilir kapalama.', 750.00, 20, 'INC-BLK-001', 4, 4, 2, 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&auto=format&fit=crop&q=80'),
    ('Altın İkili Set (Kolye + Küpe)', 'Birbirini tamamlayan 14 ayar altın kolye ve küpe seti. Özel hediye kutusunda sunulur.', 2100.00, 8, 'ALT-SET-001', 1, 5, 1, 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop&q=80'),
    ('Gümüş Charm Bileklik', 'Özelleştirilebilir 925 ayar gümüş zincir üzerine seçimlik charm detayları.', 420.00, 25, 'GUM-BLK-001', 2, 4, 2, 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&auto=format&fit=crop&q=80'),
    ('Roz Altın Oval Yüzük', 'Oval kesim beyaz zirkon taşlı, 14 ayar roz altın yüzük. Modern ve şık tasarım.', 980.00, 12, 'ROZ-YUZ-001', 1, 2, 1, 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&auto=format&fit=crop&q=80'),
    ('Kristal Sarkan Küpe', 'Kristal taşlı, 5cm sarkan küpe. Özel geceler için mükemmel seçim.', 550.00, 18, 'SWA-KUP-001', 3, 3, 2, 'https://images.unsplash.com/photo-1588444650733-d0f3f394b8e4?w=600&auto=format&fit=crop&q=80'),
    ('İnce Altın Zincir Kolye', 'Minimalist 40cm ince 14 ayar altın zincir kolye. Her tarzla uyumlu.', 890.00, 22, 'ALT-KLY-002', 1, 1, 1, 'https://images.unsplash.com/photo-1573408301185-9519bf4d0e94?w=600&auto=format&fit=crop&q=80'),
    ('Gümüş Ay Yüzük', 'El oyması ay motifli 925 ayar gümüş yüzük. Bohem tarzının vazgeçilmezi.', 290.00, 35, 'GUM-YUZ-002', 2, 2, 2, 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80');
