# 🚘 LuxeDrive India — Premium Car Rental Clone

A full-stack clone of **Fleetzen Manager** rebranded as **LuxeDrive India**, with all amounts displayed in **Indian Rupees (₹)**.

---

## 📁 Project Structure

```
car renta/
├── backend/
│   ├── db.php              # Database connection + CORS headers
│   ├── auth.php            # Login / Register / Logout API
│   ├── vehicles.php        # Vehicle CRUD API
│   ├── bookings.php        # Bookings API
│   └── luxedrive_db.sql    # Database schema + seed data
│
└── frontend/
    ├── index.html          # 🏠 Homepage (Hero, Fleet, How It Works, Testimonials)
    ├── css/
    │   └── style.css       # Complete dark luxury theme
    ├── js/
    │   └── utils.js        # Auth, API calls, Toast, Modal, INR formatter
    └── pages/
        ├── detail.html     # 🚗 Vehicle detail + booking form
        ├── dashboard.html  # 👤 Customer dashboard
        └── admin.html      # 🔧 Admin panel
```

---

## ⚙️ Setup Instructions

### 1. Requirements
- **XAMPP / WAMP / LAMP** (PHP 7.4+ & MySQL)
- Place this folder inside `htdocs/` (XAMPP) or your web server root

### 2. Database Setup
1. Open **phpMyAdmin** → `http://localhost/phpmyadmin`
2. Click **Import** → select `backend/luxedrive_db.sql`
3. Click **Go** — database and all tables + sample data will be created

### 3. Run the App
Open in browser:
```
http://localhost/car renta/frontend/index.html
```

---

## 🔑 Demo Credentials

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@luxedrive.in     | admin123  |
| Customer | Register a new account | — |

---

## 🌟 Features

### Frontend
- ✅ **Dark luxury theme** with gold accents
- ✅ **Homepage** with animated hero, fleet grid, how-it-works, testimonials
- ✅ **Fleet page** with search, category filters, availability badges
- ✅ **Vehicle Detail Page** with live price calculator
- ✅ **Customer Dashboard** with booking history & stats
- ✅ **Admin Panel** with full vehicle & booking management
- ✅ **All amounts in Indian Rupees (₹)** via `Intl.NumberFormat`
- ✅ **Responsive** for mobile, tablet, desktop
- ✅ **Toast notifications** and loading states

### Backend
- ✅ **PHP REST API** for auth, vehicles, bookings
- ✅ **MySQL database** with relations (users → bookings → vehicles)
- ✅ **Conflict detection** — prevents double bookings
- ✅ **Password hashing** with bcrypt
- ✅ **CORS headers** configured

---

## 💰 Sample Car Prices (INR)

| Vehicle                  | Price/Day     |
|--------------------------|---------------|
| Ferrari 296 GTB          | ₹1,10,000     |
| Rolls-Royce Ghost        | ₹1,20,000     |
| Lamborghini Huracán      | ₹85,000       |
| Bentley Continental GT   | ₹90,000       |
| Aston Martin DB11        | ₹72,000       |
| Mercedes G-Wagon AMG     | ₹65,000       |
| Range Rover Autobiography| ₹55,000       |
| Porsche 911 Carrera S    | ₹45,000       |
| BMW M8 Convertible       | ₹38,000       |
| Tesla Model S Plaid      | ₹18,000       |

---

## 🤝 Credits
Cloned and adapted from [Fleetzen Manager](https://fleetzen-manager.lovable.app/)  
Redesigned as **LuxeDrive India** with INR pricing.
