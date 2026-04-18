-- LuxeDrive India - Database Setup
-- Run this SQL in phpMyAdmin or MySQL to set up the database

CREATE DATABASE IF NOT EXISTS luxedrive_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE luxedrive_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    role ENUM('customer', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Vehicles Table
CREATE TABLE IF NOT EXISTS vehicles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    year INT NOT NULL,
    category ENUM('Sedan', 'SUV', 'Sports', 'Convertible', 'Electric') NOT NULL,
    seats INT NOT NULL,
    transmission ENUM('Automatic', 'Manual') DEFAULT 'Automatic',
    fuel_type ENUM('Petrol', 'Diesel', 'Electric', 'Hybrid') DEFAULT 'Petrol',
    price_per_day DECIMAL(12,2) NOT NULL,
    rating DECIMAL(3,1) DEFAULT 4.5,
    status ENUM('available', 'unavailable', 'maintenance') DEFAULT 'available',
    image_url VARCHAR(500),
    features TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    vehicle_id INT NOT NULL,
    pickup_date DATE NOT NULL,
    return_date DATE NOT NULL,
    total_days INT NOT NULL,
    total_amount DECIMAL(14,2) NOT NULL,
    status ENUM('pending', 'confirmed', 'active', 'completed', 'cancelled') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE
);

-- Admin user (password: admin123)
INSERT INTO users (name, email, password, phone, role) VALUES 
('Admin User', 'admin@luxedrive.in', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '9999999999', 'admin');

-- Sample Vehicles (ALL prices in Indian Rupees)
INSERT INTO vehicles (brand, model, year, category, seats, transmission, fuel_type, price_per_day, rating, status, image_url, features, description) VALUES
('Lamborghini', 'Huracan Evo', 2024, 'Sports', 2, 'Automatic', 'Petrol', 85000.00, 4.9, 'available', 
 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', 
 'Carbon Fibre Interior,Launch Control,Active Aerodynamics,Magnetic Ride Suspension', 
 'Experience raw Italian power with the Huracan Evo. A masterpiece of engineering and design.'),

('Rolls-Royce', 'Ghost', 2024, 'Sedan', 4, 'Automatic', 'Petrol', 120000.00, 4.9, 'available', 
 'https://images.unsplash.com/photo-1563720223523-b4c4d23a7d6e?w=800', 
 'Starlight Headliner,Rear Lounge,Bespoke Audio,Massage Seats', 
 'The epitome of British luxury. Roll through the city in unmatched opulence.'),

('Porsche', '911 Carrera S', 2024, 'Sports', 4, 'Automatic', 'Petrol', 45000.00, 4.8, 'available', 
 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', 
 'Sport Chrono,PDK Transmission,PASM Suspension,Bose Sound',
 'Iconic German engineering. The 911 is the benchmark of sports car performance.'),

('Mercedes-Benz', 'G-Wagon AMG', 2024, 'SUV', 5, 'Automatic', 'Petrol', 65000.00, 4.8, 'available', 
 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=800', 
 'AMG Performance,Off-Road Mode,Burmester Sound,Night Vision',
 'The legendary G-Wagon. Unstoppable off-road, undeniable on it.'),

('Tesla', 'Model S Plaid', 2024, 'Electric', 5, 'Automatic', 'Electric', 18000.00, 4.7, 'available', 
 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800', 
 'Autopilot,17 inch Display,Zero Emissions,Ludicrous Mode',
 'The future of driving. 1020 hp, 0-100 in 2.1 seconds. Pure electric luxury.'),

('BMW', 'M8 Convertible', 2024, 'Convertible', 4, 'Automatic', 'Petrol', 38000.00, 4.7, 'available', 
 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800', 
 'M xDrive,Soft Top Roof,Harman Kardon,Head-Up Display',
 'Open-top luxury meets M-series performance. The ultimate convertible experience.'),

('Aston Martin', 'DB11 Volante', 2024, 'Convertible', 2, 'Automatic', 'Petrol', 72000.00, 4.9, 'unavailable', 
 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', 
 'Twin-Turbo V8,Aeroblade,Satellite Navigation,Bang and Olufsen Audio',
 'Pure British elegance. The DB11 Volante is James Bond made real.'),

('Land Rover', 'Range Rover Autobiography', 2024, 'SUV', 5, 'Automatic', 'Hybrid', 55000.00, 4.8, 'available', 
 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800', 
 'Terrain Response,Executive Class Rear,Meridian Sound,Air Suspension',
 'Britain finest SUV. Luxurious comfort meets unparalleled off-road capability.'),

('Ferrari', '296 GTB', 2024, 'Sports', 2, 'Automatic', 'Hybrid', 110000.00, 5.0, 'available', 
 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800', 
 'Plug-in Hybrid,Manettino Dial,Carbon Ceramic Brakes,F1-DCT Gearbox',
 'The prancing horse at its finest. Mid-engined perfection from Maranello.'),

('Bentley', 'Continental GT', 2024, 'Sports', 4, 'Automatic', 'Petrol', 90000.00, 4.8, 'available', 
 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', 
 'W12 Engine,Rotating Dashboard,Naim Audio,All-Wheel Drive',
 'Handcrafted British luxury. The Continental GT redefines grand touring.');
