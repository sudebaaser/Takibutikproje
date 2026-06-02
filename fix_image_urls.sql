UPDATE products SET image_url = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80' WHERE sku = 'ALT-KLY-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80' WHERE sku = 'GUM-YUZ-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80' WHERE sku = 'PIR-KUP-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&auto=format&fit=crop&q=80' WHERE sku = 'INC-BLK-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop&q=80' WHERE sku = 'ALT-SET-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=600&auto=format&fit=crop&q=80' WHERE sku = 'GUM-BLK-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&auto=format&fit=crop&q=80' WHERE sku = 'ROZ-YUZ-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1588444650733-d0f3f394b8e4?w=600&auto=format&fit=crop&q=80' WHERE sku = 'SWA-KUP-001';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1573408301185-9519bf4d0e94?w=600&auto=format&fit=crop&q=80' WHERE sku = 'ALT-KLY-002';
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80' WHERE sku = 'GUM-YUZ-002';

SELECT id, name, sku, image_url FROM products ORDER BY id;
