-- Seed data: Categories + Products
-- Safe to re-run because we use ON CONFLICT DO NOTHING on unique keys (slug, sku)

-- =========================
-- CATEGORIES (8)
-- =========================
INSERT INTO categories (id, name, slug, description, image, created_at, updated_at)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'Electronics', 'electronics', 'Phones, laptops, accessories and smart devices.', 'https://images.unsplash.com/photo-1518770660439-4636190af475', NOW(), NOW()),
  ('22222222-2222-2222-2222-222222222222', 'Fashion', 'fashion', 'Clothing, shoes, and accessories for everyone.', 'https://images.unsplash.com/photo-1520975869018-9fef7ef22f74', NOW(), NOW()),
  ('33333333-3333-3333-3333-333333333333', 'Home & Kitchen', 'home-kitchen', 'Everything you need for home and kitchen.', 'https://images.unsplash.com/photo-1507668077129-56a0d0b6f66b', NOW(), NOW()),
  ('44444444-4444-4444-4444-444444444444', 'Beauty', 'beauty', 'Skincare, haircare, perfumes, and beauty tools.', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9', NOW(), NOW()),
  ('55555555-5555-5555-5555-555555555555', 'Sports', 'sports', 'Sportswear, equipment, and training essentials.', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438', NOW(), NOW()),
  ('66666666-6666-6666-6666-666666666666', 'Books', 'books', 'Books for learning, business, and entertainment.', 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f', NOW(), NOW()),
  ('77777777-7777-7777-7777-777777777777', 'Gaming', 'gaming', 'Consoles, games, and gaming accessories.', 'https://images.unsplash.com/photo-1542751371-adc38448a05e', NOW(), NOW()),
  ('88888888-8888-8888-8888-888888888888', 'Groceries', 'groceries', 'Daily groceries and pantry essentials.', 'https://images.unsplash.com/photo-1542838132-92c53300491e', NOW(), NOW())
ON CONFLICT (slug) DO NOTHING;


-- =========================
-- PRODUCTS (40)
-- Note: JSONB columns: images/tags/specs
-- =========================
INSERT INTO products (
  id, name, price, old_price, currency, images, tags, specs,
  category_id, brand, rating, reviews_count, stock, sku,
  views, purchases, description, created_at, updated_at
)
VALUES

-- Electronics (5)
(gen_random_uuid(), 'Smartphone X1 128GB', 18999.00, 20999.00, 'EGP',
 '["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9","https://images.unsplash.com/photo-1510557880182-3d4d3c00a0b5"]'::jsonb,
 '["hot","new","mobile"]'::jsonb,
 '{"storage":"128GB","ram":"8GB","screen":"6.5 inch","battery":"5000mAh","warranty":"12 months"}'::jsonb,
 '11111111-1111-1111-1111-111111111111', 'NovaTech', 4.6, 248, 35, 'ELEC-001',
 1200, 88, 'Powerful smartphone with smooth performance and long battery life.', NOW() - INTERVAL '20 days', NOW() - INTERVAL '2 days'),

(gen_random_uuid(), 'Wireless Earbuds Pro', 1499.00, 1999.00, 'EGP',
 '["https://images.unsplash.com/photo-1585386959984-a41552231693","https://images.unsplash.com/photo-1518441902117-f0a2b8f2d3b2"]'::jsonb,
 '["audio","bestseller"]'::jsonb,
 '{"noiseCancellation":"Yes","battery":"24 hours","charging":"USB-C","warranty":"12 months"}'::jsonb,
 '11111111-1111-1111-1111-111111111111', 'SoundWave', 4.4, 520, 120, 'ELEC-002',
 2400, 210, 'Comfortable earbuds with strong bass and clear calls.', NOW() - INTERVAL '35 days', NOW() - INTERVAL '1 day'),

(gen_random_uuid(), 'Laptop Air 14"', 32999.00, 35999.00, 'EGP',
 '["https://images.unsplash.com/photo-1517336714731-489689fd1ca8","https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2"]'::jsonb,
 '["laptop","work"]'::jsonb,
 '{"cpu":"i5","ram":"16GB","storage":"512GB SSD","weight":"1.3kg","warranty":"12 months"}'::jsonb,
 '11111111-1111-1111-1111-111111111111', 'Aero', 4.7, 132, 18, 'ELEC-003',
 980, 41, 'Lightweight laptop designed for productivity and portability.', NOW() - INTERVAL '60 days', NOW() - INTERVAL '3 days'),

(gen_random_uuid(), 'Smart Watch Active', 2499.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1523275335684-37898b6baf30","https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1"]'::jsonb,
 '["fitness","wearable"]'::jsonb,
 '{"heartRate":"Yes","waterResistant":"5ATM","battery":"7 days","warranty":"12 months"}'::jsonb,
 '11111111-1111-1111-1111-111111111111', 'Pulse', 4.2, 86, 55, 'ELEC-004',
 760, 28, 'Track your steps, workouts, and heart rate with a bright display.', NOW() - INTERVAL '15 days', NOW()),

(gen_random_uuid(), 'Portable Power Bank 20,000mAh', 899.00, 1099.00, 'EGP',
 '["https://images.unsplash.com/photo-1609592429871-9d3f31c52a4d","https://images.unsplash.com/photo-1612810436541-2f3b4a9f1cc2"]'::jsonb,
 '["charging","travel"]'::jsonb,
 '{"capacity":"20000mAh","ports":"2x USB + USB-C","fastCharge":"Yes","warranty":"6 months"}'::jsonb,
 '11111111-1111-1111-1111-111111111111', 'VoltGo', 4.5, 310, 200, 'ELEC-005',
 1800, 160, 'Fast charging power bank for long trips and heavy use.', NOW() - INTERVAL '75 days', NOW()),


-- Fashion (5)
(gen_random_uuid(), 'Classic Denim Jacket', 1199.00, 1499.00, 'EGP',
 '["https://images.unsplash.com/photo-1520975958221-32e01d1c6e66","https://images.unsplash.com/photo-1520975916090-3105956dac38"]'::jsonb,
 '["fashion","jacket"]'::jsonb,
 '{"material":"Denim","fit":"Regular","color":"Blue"}'::jsonb,
 '22222222-2222-2222-2222-222222222222', 'UrbanWear', 4.3, 64, 70, 'FASH-001',
 420, 19, 'Timeless denim jacket that works with any outfit.', NOW() - INTERVAL '25 days', NOW()),

(gen_random_uuid(), 'Running Shoes Flex', 1699.00, 1999.00, 'EGP',
 '["https://images.unsplash.com/photo-1542291026-7eec264c27ff","https://images.unsplash.com/photo-1528701800489-20be3c6a2f90"]'::jsonb,
 '["shoes","sports"]'::jsonb,
 '{"sole":"Rubber","breathable":"Yes","usage":"Running"}'::jsonb,
 '22222222-2222-2222-2222-222222222222', 'Stride', 4.6, 180, 90, 'FASH-002',
 980, 77, 'Lightweight running shoes with responsive cushioning.', NOW() - INTERVAL '55 days', NOW()),

(gen_random_uuid(), 'Cotton T-Shirt Premium', 299.00, 399.00, 'EGP',
 '["https://images.unsplash.com/photo-1520975916090-3105956dac38","https://images.unsplash.com/photo-1520975958221-32e01d1c6e66"]'::jsonb,
 '["tshirt","basic"]'::jsonb,
 '{"material":"100% Cotton","fit":"Regular","care":"Machine wash"}'::jsonb,
 '22222222-2222-2222-2222-222222222222', 'BasicCo', 4.1, 92, 250, 'FASH-003',
 1500, 120, 'Soft cotton t-shirt for everyday comfort.', NOW() - INTERVAL '10 days', NOW()),

(gen_random_uuid(), 'Leather Belt', 249.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f","https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"]'::jsonb,
 '["accessory","leather"]'::jsonb,
 '{"material":"Genuine leather","color":"Brown","width":"3.5cm"}'::jsonb,
 '22222222-2222-2222-2222-222222222222', 'CraftLine', 4.0, 33, 140, 'FASH-004',
 260, 14, 'Durable belt with a classic buckle.', NOW() - INTERVAL '90 days', NOW()),

(gen_random_uuid(), 'Hoodie Street Comfort', 799.00, 999.00, 'EGP',
 '["https://images.unsplash.com/photo-1520975958221-32e01d1c6e66","https://images.unsplash.com/photo-1520975916090-3105956dac38"]'::jsonb,
 '["hoodie","winter"]'::jsonb,
 '{"material":"Cotton blend","fit":"Relaxed","color":"Black"}'::jsonb,
 '22222222-2222-2222-2222-222222222222', 'UrbanWear', 4.4, 71, 110, 'FASH-005',
 640, 46, 'Warm hoodie with soft inner lining.', NOW() - INTERVAL '40 days', NOW()),


-- Home & Kitchen (5)
(gen_random_uuid(), 'Non-stick Cookware Set 7pcs', 1999.00, 2499.00, 'EGP',
 '["https://images.unsplash.com/photo-1507668077129-56a0d0b6f66b","https://images.unsplash.com/photo-1506368083636-6defb67639a7"]'::jsonb,
 '["kitchen","cooking"]'::jsonb,
 '{"pieces":"7","coating":"Non-stick","compatible":"Gas/Electric","warranty":"12 months"}'::jsonb,
 '33333333-3333-3333-3333-333333333333', 'HomeChef', 4.5, 144, 40, 'HOME-001',
 520, 32, 'Complete cookware set for everyday cooking.', NOW() - INTERVAL '70 days', NOW()),

(gen_random_uuid(), 'Electric Kettle 1.7L', 699.00, 799.00, 'EGP',
 '["https://images.unsplash.com/photo-1544636331-e26879cd4d9b","https://images.unsplash.com/photo-1544636331-e26879cd4d9b"]'::jsonb,
 '["kettle","appliance"]'::jsonb,
 '{"capacity":"1.7L","power":"2000W","autoOff":"Yes"}'::jsonb,
 '33333333-3333-3333-3333-333333333333', 'BoilPro', 4.2, 210, 85, 'HOME-002',
 860, 68, 'Fast boiling kettle with auto shutoff.', NOW() - INTERVAL '45 days', NOW()),

(gen_random_uuid(), 'Air Fryer 4L', 2899.00, 3199.00, 'EGP',
 '["https://images.unsplash.com/photo-1585238342028-1f7b7d0f4f4e","https://images.unsplash.com/photo-1585238342028-1f7b7d0f4f4e"]'::jsonb,
 '["airfryer","healthy"]'::jsonb,
 '{"capacity":"4L","power":"1500W","programs":"8","warranty":"12 months"}'::jsonb,
 '33333333-3333-3333-3333-333333333333', 'Crispy', 4.6, 98, 25, 'HOME-003',
 1100, 90, 'Crispy food with less oil—easy presets.', NOW() - INTERVAL '30 days', NOW()),

(gen_random_uuid(), 'Memory Foam Pillow', 399.00, 499.00, 'EGP',
 '["https://images.unsplash.com/photo-1582582621959-48d27397dc30","https://images.unsplash.com/photo-1582582621959-48d27397dc30"]'::jsonb,
 '["sleep","home"]'::jsonb,
 '{"material":"Memory foam","cover":"Washable","firmness":"Medium"}'::jsonb,
 '33333333-3333-3333-3333-333333333333', 'SleepWell', 4.3, 76, 130, 'HOME-004',
 480, 29, 'Supportive pillow for better sleep posture.', NOW() - INTERVAL '18 days', NOW()),

(gen_random_uuid(), 'LED Desk Lamp', 259.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1524758631624-e2822e304c36"]'::jsonb,
 '["lamp","office"]'::jsonb,
 '{"brightness":"3 levels","power":"USB","colorTemp":"Warm/Neutral/Cool"}'::jsonb,
 '33333333-3333-3333-3333-333333333333', 'Brighty', 4.1, 55, 160, 'HOME-005',
 350, 21, 'Compact LED lamp for study and desk setups.', NOW() - INTERVAL '100 days', NOW()),


-- Beauty (5)
(gen_random_uuid(), 'Vitamin C Serum 30ml', 349.00, 449.00, 'EGP',
 '["https://images.unsplash.com/photo-1556228453-efd6c1ff04f6","https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"]'::jsonb,
 '["skincare","glow"]'::jsonb,
 '{"size":"30ml","skinType":"All","usage":"AM/PM"}'::jsonb,
 '44444444-4444-4444-4444-444444444444', 'GlowLab', 4.5, 210, 75, 'BEAU-001',
 900, 66, 'Brightening serum for a healthy glow.', NOW() - INTERVAL '22 days', NOW()),

(gen_random_uuid(), 'Hydrating Face Moisturizer', 299.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1556228453-efd6c1ff04f6","https://images.unsplash.com/photo-1556228578-4b18b50f8a7b"]'::jsonb,
 '["moisturizer","daily"]'::jsonb,
 '{"size":"50ml","skinType":"Dry/Normal","fragranceFree":"Yes"}'::jsonb,
 '44444444-4444-4444-4444-444444444444', 'DermaCare', 4.2, 124, 95, 'BEAU-002',
 540, 38, 'Daily moisturizer with deep hydration.', NOW() - INTERVAL '80 days', NOW()),

(gen_random_uuid(), 'Perfume Mist Floral', 699.00, 899.00, 'EGP',
 '["https://images.unsplash.com/photo-1541643600914-78b084683601","https://images.unsplash.com/photo-1541643600914-78b084683601"]'::jsonb,
 '["perfume","gift"]'::jsonb,
 '{"size":"100ml","notes":"Floral","longevity":"6-8 hours"}'::jsonb,
 '44444444-4444-4444-4444-444444444444', 'Aroma', 4.0, 77, 60, 'BEAU-003',
 410, 22, 'Fresh floral fragrance for daily wear.', NOW() - INTERVAL '50 days', NOW()),

(gen_random_uuid(), 'Hair Dryer 2000W', 899.00, 1099.00, 'EGP',
 '["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9","https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"]'::jsonb,
 '["haircare","appliance"]'::jsonb,
 '{"power":"2000W","heatSettings":"3","coolShot":"Yes","warranty":"12 months"}'::jsonb,
 '44444444-4444-4444-4444-444444444444', 'StylePro', 4.3, 58, 40, 'BEAU-004',
 300, 18, 'Quick drying with adjustable heat settings.', NOW() - INTERVAL '120 days', NOW()),

(gen_random_uuid(), 'Sunscreen SPF 50+', 279.00, 329.00, 'EGP',
 '["https://images.unsplash.com/photo-1556228453-efd6c1ff04f6","https://images.unsplash.com/photo-1556228578-4b18b50f8a7b"]'::jsonb,
 '["spf","summer"]'::jsonb,
 '{"spf":"50+","waterResistant":"Yes","finish":"Invisible"}'::jsonb,
 '44444444-4444-4444-4444-444444444444', 'SunShield', 4.6, 190, 110, 'BEAU-005',
 1300, 105, 'High protection sunscreen for everyday use.', NOW() - INTERVAL '12 days', NOW()),


-- Sports (5)
(gen_random_uuid(), 'Yoga Mat 6mm', 249.00, 299.00, 'EGP',
 '["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b","https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"]'::jsonb,
 '["yoga","fitness"]'::jsonb,
 '{"thickness":"6mm","material":"TPE","nonSlip":"Yes"}'::jsonb,
 '55555555-5555-5555-5555-555555555555', 'FitZone', 4.4, 88, 200, 'SPRT-001',
 620, 44, 'Comfortable yoga mat with anti-slip texture.', NOW() - INTERVAL '14 days', NOW()),

(gen_random_uuid(), 'Adjustable Dumbbells Set', 3499.00, 3999.00, 'EGP',
 '["https://images.unsplash.com/photo-1517836357463-d25dfeac3438","https://images.unsplash.com/photo-1517832207067-4db24a2ae47c"]'::jsonb,
 '["gym","strength"]'::jsonb,
 '{"range":"5-25kg","material":"Steel","warranty":"12 months"}'::jsonb,
 '55555555-5555-5555-5555-555555555555', 'IronCore', 4.7, 61, 22, 'SPRT-002',
 740, 53, 'Space-saving adjustable dumbbells for home workouts.', NOW() - INTERVAL '65 days', NOW()),

(gen_random_uuid(), 'Football Size 5', 199.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1521412644187-c49fa049e84d","https://images.unsplash.com/photo-1521412644187-c49fa049e84d"]'::jsonb,
 '["football","outdoor"]'::jsonb,
 '{"size":"5","surface":"All weather","stitching":"Machine"}'::jsonb,
 '55555555-5555-5555-5555-555555555555', 'GoalPro', 4.1, 34, 150, 'SPRT-003',
 300, 20, 'Durable football suitable for training and matches.', NOW() - INTERVAL '200 days', NOW()),

(gen_random_uuid(), 'Sports Water Bottle 1L', 129.00, 149.00, 'EGP',
 '["https://images.unsplash.com/photo-1526401281623-2f8f4bb1b6d7","https://images.unsplash.com/photo-1526401281623-2f8f4bb1b6d7"]'::jsonb,
 '["hydration","bottle"]'::jsonb,
 '{"capacity":"1L","material":"BPA-Free","lid":"Leak-proof"}'::jsonb,
 '55555555-5555-5555-5555-555555555555', 'Hydra', 4.3, 49, 300, 'SPRT-004',
 820, 72, 'Big bottle to keep you hydrated throughout the day.', NOW() - INTERVAL '33 days', NOW()),

(gen_random_uuid(), 'Training Shorts', 279.00, 349.00, 'EGP',
 '["https://images.unsplash.com/photo-1520975869018-9fef7ef22f74","https://images.unsplash.com/photo-1520975869018-9fef7ef22f74"]'::jsonb,
 '["sportswear","summer"]'::jsonb,
 '{"material":"Polyester","fit":"Athletic","pockets":"2"}'::jsonb,
 '55555555-5555-5555-5555-555555555555', 'FitZone', 4.0, 28, 140, 'SPRT-005',
 410, 31, 'Light shorts designed for training sessions.', NOW() - INTERVAL '48 days', NOW()),


-- Books (5)
(gen_random_uuid(), 'Clean Code (Arabic Edition)', 499.00, 599.00, 'EGP',
 '["https://images.unsplash.com/photo-1524995997946-a1c2e315a42f","https://images.unsplash.com/photo-1519681393784-d120267933ba"]'::jsonb,
 '["programming","bestseller"]'::jsonb,
 '{"language":"Arabic","format":"Paperback","pages":"464"}'::jsonb,
 '66666666-6666-6666-6666-666666666666', 'TechBooks', 4.8, 310, 80, 'BOOK-001',
 2200, 180, 'Best practices for writing clean, maintainable code.', NOW() - INTERVAL '300 days', NOW()),

(gen_random_uuid(), 'Java for Beginners', 299.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1519681393784-d120267933ba","https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"]'::jsonb,
 '["java","learning"]'::jsonb,
 '{"language":"English","format":"Paperback","pages":"320"}'::jsonb,
 '66666666-6666-6666-6666-666666666666', 'LearnPress', 4.3, 90, 120, 'BOOK-002',
 860, 55, 'Simple explanations and examples to learn Java fast.', NOW() - INTERVAL '120 days', NOW()),

(gen_random_uuid(), 'Business Growth Playbook', 399.00, 499.00, 'EGP',
 '["https://images.unsplash.com/photo-1524995997946-a1c2e315a42f","https://images.unsplash.com/photo-1519681393784-d120267933ba"]'::jsonb,
 '["business","marketing"]'::jsonb,
 '{"language":"English","format":"Paperback","pages":"280"}'::jsonb,
 '66666666-6666-6666-6666-666666666666', 'BizHouse', 4.1, 42, 60, 'BOOK-003',
 300, 18, 'Frameworks and strategies for scaling a business.', NOW() - INTERVAL '90 days', NOW()),

(gen_random_uuid(), 'Design Patterns Explained', 459.00, 549.00, 'EGP',
 '["https://images.unsplash.com/photo-1519681393784-d120267933ba","https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"]'::jsonb,
 '["software","patterns"]'::jsonb,
 '{"language":"English","format":"Paperback","pages":"360"}'::jsonb,
 '66666666-6666-6666-6666-666666666666', 'TechBooks', 4.4, 61, 70, 'BOOK-004',
 520, 29, 'Understand common patterns with practical examples.', NOW() - INTERVAL '170 days', NOW()),

(gen_random_uuid(), 'SQL Essentials', 279.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1524995997946-a1c2e315a42f","https://images.unsplash.com/photo-1519681393784-d120267933ba"]'::jsonb,
 '["database","sql"]'::jsonb,
 '{"language":"English","format":"Paperback","pages":"240"}'::jsonb,
 '66666666-6666-6666-6666-666666666666', 'LearnPress', 4.2, 37, 95, 'BOOK-005',
 410, 24, 'Core SQL queries and concepts for real projects.', NOW() - INTERVAL '150 days', NOW()),


-- Gaming (5)
(gen_random_uuid(), 'Gaming Mouse RGB', 599.00, 799.00, 'EGP',
 '["https://images.unsplash.com/photo-1587202372775-e229f172b9d7","https://images.unsplash.com/photo-1542751371-adc38448a05e"]'::jsonb,
 '["gaming","mouse"]'::jsonb,
 '{"dpi":"12000","buttons":"6","connection":"Wired"}'::jsonb,
 '77777777-7777-7777-7777-777777777777', 'GameX', 4.5, 112, 150, 'GAME-001',
 1350, 99, 'High precision mouse with customizable RGB.', NOW() - INTERVAL '44 days', NOW()),

(gen_random_uuid(), 'Mechanical Keyboard TKL', 1399.00, 1599.00, 'EGP',
 '["https://images.unsplash.com/photo-1517336714731-489689fd1ca8","https://images.unsplash.com/photo-1555685812-4b943f1cb0eb"]'::jsonb,
 '["keyboard","gaming"]'::jsonb,
 '{"switch":"Blue","layout":"TKL","backlight":"RGB"}'::jsonb,
 '77777777-7777-7777-7777-777777777777', 'KeyForge', 4.6, 89, 60, 'GAME-002',
 980, 68, 'Tactile mechanical keyboard for fast gaming.', NOW() - INTERVAL '77 days', NOW()),

(gen_random_uuid(), 'Console Controller Wireless', 899.00, 999.00, 'EGP',
 '["https://images.unsplash.com/photo-1542751371-adc38448a05e","https://images.unsplash.com/photo-1542751371-adc38448a05e"]'::jsonb,
 '["controller","wireless"]'::jsonb,
 '{"battery":"12 hours","connection":"Bluetooth","vibration":"Yes"}'::jsonb,
 '77777777-7777-7777-7777-777777777777', 'PlayPro', 4.3, 54, 80, 'GAME-003',
 520, 31, 'Comfortable controller with stable wireless connection.', NOW() - INTERVAL '90 days', NOW()),

(gen_random_uuid(), 'Gaming Headset 7.1', 999.00, 1299.00, 'EGP',
 '["https://images.unsplash.com/photo-1518441902117-f0a2b8f2d3b2","https://images.unsplash.com/photo-1585386959984-a41552231693"]'::jsonb,
 '["headset","audio"]'::jsonb,
 '{"surround":"7.1","mic":"Detachable","warranty":"12 months"}'::jsonb,
 '77777777-7777-7777-7777-777777777777', 'SoundWave', 4.4, 103, 75, 'GAME-004',
 760, 49, 'Immersive sound with clear mic quality.', NOW() - INTERVAL '38 days', NOW()),

(gen_random_uuid(), 'Gaming Chair Ergonomic', 4999.00, 5999.00, 'EGP',
 '["https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1524758631624-e2822e304c36"]'::jsonb,
 '["chair","setup"]'::jsonb,
 '{"material":"PU Leather","maxLoad":"120kg","features":"Lumbar support"}'::jsonb,
 '77777777-7777-7777-7777-777777777777', 'SeatMax', 4.2, 27, 15, 'GAME-005',
 410, 18, 'Ergonomic chair built for long sessions.', NOW() - INTERVAL '140 days', NOW()),


-- Groceries (10) - more items here for variety
(gen_random_uuid(), 'Olive Oil Extra Virgin 1L', 289.00, 329.00, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["grocery","healthy"]'::jsonb,
 '{"size":"1L","origin":"Mediterranean","type":"Extra Virgin"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'GreenFarm', 4.6, 88, 140, 'GROC-001',
 900, 120, 'Premium extra virgin olive oil for cooking and salads.', NOW() - INTERVAL '20 days', NOW()),

(gen_random_uuid(), 'Basmati Rice 5kg', 249.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["grocery","staple"]'::jsonb,
 '{"weight":"5kg","type":"Basmati","pack":"Bag"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'DailyGrain', 4.3, 64, 200, 'GROC-002',
 620, 70, 'Fragrant long-grain basmati rice.', NOW() - INTERVAL '45 days', NOW()),

(gen_random_uuid(), 'Pasta Penne 500g', 39.00, 49.00, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["grocery","quick"]'::jsonb,
 '{"weight":"500g","type":"Penne","cookTime":"10 min"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'Italia', 4.1, 55, 400, 'GROC-003',
 710, 85, 'Perfect pasta for quick meals.', NOW() - INTERVAL '12 days', NOW()),

(gen_random_uuid(), 'Coffee Beans Medium Roast 250g', 149.00, 179.00, 'EGP',
 '["https://images.unsplash.com/photo-1511920170033-f8396924c348","https://images.unsplash.com/photo-1511920170033-f8396924c348"]'::jsonb,
 '["coffee","grocery"]'::jsonb,
 '{"weight":"250g","roast":"Medium","notes":"Chocolate"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'BeanWorks', 4.5, 91, 180, 'GROC-004',
 980, 110, 'Balanced coffee beans with smooth taste.', NOW() - INTERVAL '28 days', NOW()),

(gen_random_uuid(), 'Green Tea 100 Bags', 99.00, 119.00, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["tea","grocery"]'::jsonb,
 '{"bags":"100","type":"Green Tea","caffeine":"Low"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'TeaHouse', 4.2, 48, 300, 'GROC-005',
 520, 63, 'Refreshing green tea bags for daily use.', NOW() - INTERVAL '70 days', NOW()),

(gen_random_uuid(), 'Honey Natural 500g', 179.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1471943038886-87c772c31367","https://images.unsplash.com/photo-1471943038886-87c772c31367"]'::jsonb,
 '["honey","healthy"]'::jsonb,
 '{"weight":"500g","type":"Natural","origin":"Local"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'BeePure', 4.6, 72, 120, 'GROC-006',
 610, 74, 'Natural honey great for drinks and desserts.', NOW() - INTERVAL '33 days', NOW()),

(gen_random_uuid(), 'Oats Rolled 1kg', 129.00, 149.00, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["breakfast","fitness"]'::jsonb,
 '{"weight":"1kg","type":"Rolled","fiber":"High"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'FitGrain', 4.4, 58, 250, 'GROC-007',
 730, 92, 'Healthy oats perfect for breakfast.', NOW() - INTERVAL '25 days', NOW()),

(gen_random_uuid(), 'Milk UHT 1L', 35.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1580913428735-bd3c269d6a82","https://images.unsplash.com/photo-1580913428735-bd3c269d6a82"]'::jsonb,
 '["dairy","daily"]'::jsonb,
 '{"size":"1L","type":"UHT","fat":"Full"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'DairyDay', 4.0, 40, 500, 'GROC-008',
 800, 100, 'Fresh UHT milk for everyday use.', NOW() - INTERVAL '5 days', NOW()),

(gen_random_uuid(), 'Tomato Sauce 400g', 29.00, 35.00, 'EGP',
 '["https://images.unsplash.com/photo-1542838132-92c53300491e","https://images.unsplash.com/photo-1542838132-92c53300491e"]'::jsonb,
 '["cooking","quick"]'::jsonb,
 '{"weight":"400g","type":"Tomato Sauce","use":"Pasta"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'Saucy', 4.1, 22, 350, 'GROC-009',
 430, 48, 'Rich tomato sauce great for pasta and cooking.', NOW() - INTERVAL '60 days', NOW()),

(gen_random_uuid(), 'Chocolate Bar 100g', 25.00, NULL, 'EGP',
 '["https://images.unsplash.com/photo-1511381939415-c1a58d4a6c33","https://images.unsplash.com/photo-1511381939415-c1a58d4a6c33"]'::jsonb,
 '["snack","sweet"]'::jsonb,
 '{"weight":"100g","type":"Milk Chocolate","cocoa":"30%"}'::jsonb,
 '88888888-8888-8888-8888-888888888888', 'ChocoJoy', 4.3, 65, 600, 'GROC-010',
 1200, 210, 'Sweet chocolate bar for quick energy.', NOW() - INTERVAL '15 days', NOW())

ON CONFLICT (sku) DO NOTHING;