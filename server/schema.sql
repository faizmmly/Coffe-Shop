CREATE DATABASE IF NOT EXISTS kopi_kenangan;
USE kopi_kenangan;

CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  default_note TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS menu_items (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price INT NOT NULL,
  rating DECIMAL(2,1) DEFAULT 4.8,
  popular BOOLEAN DEFAULT FALSE,
  best_selling BOOLEAN DEFAULT FALSE,
  image VARCHAR(255),
  description TEXT
);

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(30) PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(120) NOT NULL,
  note TEXT,
  subtotal INT NOT NULL,
  discount INT DEFAULT 0,
  total INT NOT NULL,
  status VARCHAR(40) DEFAULT 'Menunggu Konfirmasi',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id VARCHAR(30) NOT NULL,
  menu_id VARCHAR(50) NOT NULL,
  menu_name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  qty INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

INSERT INTO menu_items (id, name, category, price, rating, popular, best_selling, image, description) VALUES
('cappuccino',        'Cappuccino',        'Hot Coffee',  25000, 4.5, 1, 0, 'img/menu/cappucino.jpg',          'Aroma wangi, pas diminum saat dingin.'),
('americano',         'Americano',         'Hot Coffee',  25000, 4.4, 0, 0, 'img/menu/americano.jpg',          'Nikmat saat cuaca dingin.'),
('espresso',          'Espresso',          'Hot Coffee',  25000, 4.3, 0, 0, 'img/menu/espresso.jpg',           'Teman setia saat mengerjakan tugas.'),
('caramel-macchiato', 'Caramel Macchiato', 'Hot Coffee',  32000, 4.8, 0, 1, 'img/menu/caramel-macchiato.png',  'Espresso, susu, dan saus karamel yang manis.'),
('hazelnut-latte',    'Hazelnut Latte',    'Hot Coffee',  30000, 4.7, 0, 1, 'img/menu/hazelnut-latte.png',     'Latte lembut dengan aroma kacang hazelnut.'),
('iced-latte',        'Iced Latte',        'Iced Coffee', 28000, 4.6, 1, 0, 'img/menu/iced-latte.png',         'Segar, creamy, cocok untuk siang yang panas.'),
('es-kopi-susu',      'Es Kopi Susu',      'Iced Coffee', 22000, 4.7, 1, 1, 'img/menu/es-kopi-susu.png',       'Kopi susu gula aren, favorit semua orang.'),
('mocha-frappuccino', 'Mocha Frappuccino', 'Frappuccino', 35000, 4.5, 1, 0, 'img/menu/mocha-frappuccino.png',  'Cokelat dan kopi diblender dingin, ditambah whipped cream.'),
('matcha',            'Matcha',            'Tea',         20000, 4.5, 1, 0, 'img/menu/matcha.jpg',             'Matcha pilihan saat mood sedang tidak baik-baik saja.'),
('lemon-tea',         'Lemon Tea',         'Tea',         18000, 4.2, 0, 0, 'img/menu/lemon-tea.png',          'Teh segar dengan perasan lemon.'),
('tiramisu',          'Tiramisu',          'Desserts',    30000, 4.6, 0, 0, 'img/menu/tiramisu.png',           'Kue lembut dengan lapisan kopi dan krim mascarpone.'),
('croissant',         'Croissant',         'Desserts',    22000, 4.4, 0, 0, 'img/menu/croissant.png',          'Renyah di luar, lembut di dalam. Teman kopi pagi.')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  category = VALUES(category),
  price = VALUES(price),
  rating = VALUES(rating),
  popular = VALUES(popular),
  best_selling = VALUES(best_selling),
  image = VALUES(image),
  description = VALUES(description);