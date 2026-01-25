-- Create Categories table
CREATE TABLE IF NOT EXISTS "Category" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Furniture table
CREATE TABLE IF NOT EXISTS "Furniture" (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(12, 2) NOT NULL,
  "imageUrl" VARCHAR(500),
  "categoryId" INTEGER NOT NULL REFERENCES "Category"(id) ON DELETE CASCADE,
  stock INTEGER DEFAULT 0,
  dimensions VARCHAR(255),
  material VARCHAR(255),
  style VARCHAR(255),
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS "Furniture_categoryId_idx" ON "Furniture"("categoryId");
CREATE INDEX IF NOT EXISTS "Furniture_name_idx" ON "Furniture"(name);

-- Seed initial categories
INSERT INTO "Category" (name, description) VALUES
  ('Sofas', 'Luxurious seating furniture for your living room'),
  ('Chairs', 'Premium chairs for comfort and style'),
  ('Tables', 'Elegant tables for dining and display'),
  ('Beds', 'Exquisite bed frames for restful sleep'),
  ('Cabinets', 'Fine storage and display furniture')
ON CONFLICT (name) DO NOTHING;

-- Seed initial furniture items
INSERT INTO "Furniture" (name, description, price, "categoryId", stock, dimensions, material, style) VALUES
  ('Velvet Sofa Elegance', 'Premium velvet sofa with gold accents', 4500.00, 1, 5, '230cm x 95cm x 85cm', 'Velvet upholstery', 'Modern Luxury'),
  ('Leather Chesterfield', 'Classic leather sofa with nailhead trim', 5200.00, 1, 3, '240cm x 100cm x 90cm', 'Premium leather', 'Classical'),
  ('Modern Sectional Suite', 'Contemporary sectional with adjustable headrest', 6800.00, 1, 2, '300cm x 150cm x 85cm', 'Fabric blend', 'Contemporary'),
  ('Golden Frame Chair', 'Statement chair with gold plated frame', 2800.00, 2, 8, '75cm x 75cm x 90cm', 'Velvet with metal frame', 'Art Deco'),
  ('Wing Back Executive', 'Executive leather wing chair', 3200.00, 2, 6, '80cm x 80cm x 105cm', 'Genuine leather', 'Classical'),
  ('Marble Dining Table', 'Black marble dining table with gold base', 7500.00, 3, 4, '200cm x 100cm x 75cm', 'Marble and stainless steel', 'Luxury Modern'),
  ('Glass Coffee Table', 'Tempered glass with gold frame', 1800.00, 3, 10, '120cm x 60cm x 45cm', 'Tempered glass', 'Modern'),
  ('Console Table Accent', 'Decorative console with mirror back', 2200.00, 3, 7, '140cm x 40cm x 85cm', 'Wood with mirror', 'Art Deco'),
  ('Crown Canopy Bed', 'Luxury canopy bed with silk drapes', 8900.00, 4, 2, '200cm x 200cm x 220cm', 'Wood with fabric', 'Royal'),
  ('Platform Bed Luxe', 'Modern platform bed with integrated lighting', 6200.00, 4, 5, '200cm x 200cm x 45cm', 'Wood and leather', 'Contemporary Luxury'),
  ('Glass Display Cabinet', 'Modern display cabinet with LED lighting', 4500.00, 5, 3, '120cm x 40cm x 200cm', 'Glass and brushed metal', 'Modern'),
  ('Decorative Sideboard', 'Walnut sideboard with brass handles', 5800.00, 5, 4, '180cm x 50cm x 90cm', 'Walnut wood', 'Mid-Century Modern')
ON CONFLICT DO NOTHING;
