// ===================================================
// LuxeDrive India – Mock API (replaces PHP backend)
// Works 100% client-side with localStorage persistence
// ===================================================

(function () {
  'use strict';

  /* ── SEED DATA ── */
  const VEHICLES_SEED = [
    {
      id: 1, brand: 'Lamborghini', model: 'Huracán EVO', year: 2023,
      category: 'Sports', seats: 2, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 85000, rating: 4.9, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
      features: ['Leather Interior', 'V10 Engine', 'Carbon Fiber', 'Launch Control', 'Apple CarPlay'],
      description: 'Experience the pinnacle of Italian engineering. The Huracán EVO delivers 630 horsepower with a spine-tingling V10 scream.'
    },
    {
      id: 2, brand: 'Rolls-Royce', model: 'Ghost', year: 2023,
      category: 'Sedan', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 120000, rating: 5.0, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1631262561230-01ccfacfddfb?w=800&auto=format&fit=crop',
      features: ['Starlight Headliner', 'Bespoke Audio', 'Massaging Seats', 'Night Vision', 'Rear Theatre'],
      description: 'The Ghost redefines post-opulent luxury. A masterpiece of silence, power, and unparalleled craftsmanship.'
    },
    {
      id: 3, brand: 'Ferrari', model: '488 Spider', year: 2022,
      category: 'Convertible', seats: 2, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 95000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
      features: ['Twin-Turbo V8', 'Retractable Hardtop', 'Ferrari Telemetry', 'Carbon Seats', 'Side Slip Control'],
      description: 'Open-air Ferrari thrills with the wind in your hair. 661 PS of pure Italian passion.'
    },
    {
      id: 4, brand: 'Porsche', model: '911 Turbo S', year: 2023,
      category: 'Sports', seats: 4, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 65000, rating: 4.9, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop',
      features: ['AWD', 'Sport Chrono', 'PASM', 'Alcantara Interior', 'Surround View'],
      description: 'The benchmark sports car. 650 PS, 2.7s 0–100 km/h, iconic silhouette.'
    },
    {
      id: 5, brand: 'Tesla', model: 'Model S Plaid', year: 2023,
      category: 'Electric', seats: 5, transmission: 'Automatic', fuel_type: 'Electric',
      price_per_day: 25000, rating: 4.7, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop',
      features: ['1020 HP', 'Autopilot', '17" Touchscreen', 'OTA Updates', 'Yoke Steering'],
      description: 'The world\'s fastest accelerating production car. 0–100 km/h in under 2 seconds — silently.'
    },
    {
      id: 6, brand: 'BMW', model: 'X7 M60i', year: 2023,
      category: 'SUV', seats: 7, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 35000, rating: 4.6, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&auto=format&fit=crop',
      features: ['Sky Lounge Roof', 'Bowers & Wilkins', '4-Zone Climate', 'Air Suspension', 'Adaptive Cruise'],
      description: 'BMW\'s flagship SUV. Commanding road presence with V8 power and three-row luxury.'
    },
    {
      id: 7, brand: 'Mercedes-Benz', model: 'G 63 AMG', year: 2023,
      category: 'SUV', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 55000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=800&auto=format&fit=crop',
      features: ['V8 Biturbo', '3 Locking Diffs', 'MBUX', 'Burmester Sound', 'Designo Interior'],
      description: 'An icon of luxury off-road prowess. The G63 makes any road — or lack thereof — your domain.'
    },
    {
      id: 8, brand: 'Aston Martin', model: 'DB11', year: 2022,
      category: 'Convertible', seats: 2, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 78000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop',
      features: ['V12 Engine', 'Aeroblade', 'Bang & Olufsen', 'Satellite Navigation', 'Sport Plus Mode'],
      description: 'A grand tourer that seduces with beauty and spine-tingling V12 performance.'
    },
    {
      id: 9, brand: 'Range Rover', model: 'Sport SVR', year: 2023,
      category: 'SUV', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 42000, rating: 4.7, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop',
      features: ['Supercharged V8', 'Terrain Response', 'Meridian Audio', 'Pixel Lights', 'Head-Up Display'],
      description: 'Performance and luxury in perfect harmony. 575 PS supercharged heart in a refined SUV body.'
    },
    {
      id: 10, brand: 'Bentley', model: 'Continental GT', year: 2023,
      category: 'Sports', seats: 4, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 100000, rating: 4.9, status: 'unavailable',
      image_url: 'https://images.unsplash.com/photo-1628043690186-b4b1057e0e37?w=800&auto=format&fit=crop',
      features: ['W12 Engine', 'Rotating Display', 'Diamond Quilting', 'All-Wheel Steering', 'Naim Audio'],
      description: 'The definitive luxury GT. 650 hp W12 elegance that covers ground with serenity.'
    },
    {
      id: 11, brand: 'McLaren', model: '720S', year: 2022,
      category: 'Sports', seats: 2, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 90000, rating: 4.9, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1620882894520-21a486d38e24?w=800&auto=format&fit=crop',
      features: ['720 PS', 'Dihedral Doors', 'Active Dynamics', 'Carbon MonoCell', 'Track Mode'],
      description: 'Designed exclusively around the driver. The 720S offers a direct, visceral supercar experience.'
    },
    {
      id: 12, brand: 'Lexus', model: 'LC 500', year: 2023,
      category: 'Convertible', seats: 4, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 32000, rating: 4.6, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1622200294723-5e8ed59adab4?w=800&auto=format&fit=crop',
      features: ['V8 Naturally Aspirated', 'Mark Levinson Audio', 'Glass Roof', 'Sport Package', 'Yamaha Sound'],
      description: 'Japanese craftsmanship meets supercar design. A naturally aspirated V8 work of art.'
    },
    {
      id: 13, brand: 'Mercedes-Maybach', model: 'S-Class S680', year: 2024,
      category: 'Sedan', seats: 4, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 95000, rating: 5.0, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1628157748807-6c2e3990666d?w=800&auto=format&fit=crop',
      features: ['V12 Engine', 'Executive Rear Seats', 'Champagne Flutes', 'Burmester High-End 4D', 'Magic Body Control'],
      description: 'The epitome of chauffeured luxury. Hand-crafted opulence powered by a velvety V12 engine.'
    },
    {
      id: 14, brand: 'Bentley', model: 'Flying Spur', year: 2023,
      category: 'Sedan', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 110000, rating: 4.9, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&auto=format&fit=crop',
      features: ['W12 Twin Turbo', 'Naim Audio', 'Diamond Quilting', 'Rotating Display', 'Adaptive Suspension'],
      description: 'A blend of performance and extreme luxury. The ultimate grand touring sedan.'
    },
    {
      id: 15, brand: 'Porsche', model: 'Panamera Turbo S', year: 2023,
      category: 'Sedan', seats: 4, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 75000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop',
      features: ['AWD', 'Sport Chrono', 'Rear Axle Steering', 'Burmester 3D', 'Carbon Ceramic Brakes'],
      description: 'The sports car for four. Blistering acceleration with Panamera practicality.'
    },
    {
      id: 16, brand: 'Audi', model: 'A8 L', year: 2023,
      category: 'Sedan', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 48000, rating: 4.7, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1606152421802-dbadbcb8ef55?w=800&auto=format&fit=crop',
      features: ['Quattro AWD', 'Matrix LED', 'Bang & Olufsen 3D', 'Predictive Suspension', 'Ventilated Seats'],
      description: 'Understated elegance meets cutting edge technology in Audi\'s flagship limousine.'
    },
    {
      id: 17, brand: 'Porsche', model: 'Taycan Turbo S', year: 2024,
      category: 'Electric', seats: 4, transmission: 'Automatic', fuel_type: 'Electric',
      price_per_day: 60000, rating: 4.9, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&auto=format&fit=crop',
      features: ['800V Architecture', 'Sport Chrono', 'Electric Sport Sound', 'Curved Display', 'Launch Control'],
      description: 'Soul, electrified. A pure Porsche sports car experience powered by next-generation EV technology.'
    },
    {
      id: 18, brand: 'Audi', model: 'RS Q8', year: 2023,
      category: 'SUV', seats: 5, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 45000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1614120892040-42f2ed84dc13?w=800&auto=format&fit=crop',
      features: ['Twin-Turbo V8', 'Quattro', 'Air Suspension Sport', 'RS Ceramic Brakes', 'Valcona Leather'],
      description: 'A monster in a tuxedo. Nürburgring-conquering performance hiding inside a luxury SUV.'
    },
    {
      id: 19, brand: 'McLaren', model: 'Artura', year: 2024,
      category: 'Sports', seats: 2, transmission: 'Automatic', fuel_type: 'Hybrid',
      price_per_day: 82000, rating: 4.8, status: 'available',
      image_url: 'https://images.unsplash.com/photo-1621250325492-f0c3d9a5840d?w=800&auto=format&fit=crop',
      features: ['Plug-in Hybrid V6', 'Carbon Architecture', 'E-Motor', 'Pirelli Trofeo R', 'ClubSport Seats'],
      description: 'The next generation of supercar. A high-performance hybrid delivering instant torque and sharp dynamics.'
    },
    {
      id: 20, brand: 'Lamborghini', model: 'Aventador S Roadster', year: 2022,
      category: 'Convertible', seats: 2, transmission: 'Automatic', fuel_type: 'Petrol',
      price_per_day: 135000, rating: 5.0, status: 'unavailable',
      image_url: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&auto=format&fit=crop',
      features: ['V12 Engine', 'Removable Roof Panels', 'LDVA 2.0', '4-Wheel Steering', 'Carbon Fiber Monocoque'],
      description: 'Pure V12 theatre. Removable roof panels unleash the full symphony of Lamborghini.'
    }
  ];

  const DEMO_USERS = [
    { id: 1, name: 'Admin User', email: 'admin@luxedrive.in', password: 'admin123', phone: '+91 98765 00000', role: 'admin' },
    { id: 2, name: 'Rahul Mehta',  email: 'rahul@demo.com', password: 'demo123', phone: '+91 98765 43210', role: 'user' }
  ];

  /* ── localStorage helpers ── */
  function getData(key, fallback) {
    try { return JSON.parse(localStorage.getItem('ld_' + key)) ?? fallback; }
    catch { return fallback; }
  }
  function setData(key, val) {
    localStorage.setItem('ld_' + key, JSON.stringify(val));
  }

  /* Force a re-seed of vehicles since new vehicles were added directly in code */
  localStorage.removeItem('ld_seeded');

  /* initialise seed data once */
  if (!localStorage.getItem('ld_seeded')) {
    setData('vehicles', VEHICLES_SEED);
    setData('users', DEMO_USERS);
    setData('bookings', []);
    setData('next_user_id', 3);
    setData('next_booking_id', 1);
    localStorage.setItem('ld_seeded', '1');
  }

  /* ── Tiny JWT-like token ── */
  function makeToken(userId) {
    return btoa(JSON.stringify({ userId, ts: Date.now() }));
  }
  function parseToken(tok) {
    try { return JSON.parse(atob(tok)); } catch { return null; }
  }

  /* ── Route handler ── */
  function handleRequest(endpoint, method, body) {
    const [path, qs] = endpoint.split('?');
    const params = Object.fromEntries(new URLSearchParams(qs || ''));
    const file   = path.split('/').pop();   // e.g. "vehicles.php"
    const action = params.action || '';
    const id     = params.id ? parseInt(params.id) : null;

    /* ─ vehicles.php ─ */
    if (file === 'vehicles.php') {
      const vehicles = getData('vehicles', VEHICLES_SEED);
      if (action === 'detail') {
        const v = vehicles.find(v => v.id === id);
        return v ? { success: true, data: v } : { success: false, message: 'Vehicle not found' };
      }
      // list / default
      let list = vehicles;
      if (params.category) list = list.filter(v => v.category === params.category);
      if (params.status)   list = list.filter(v => v.status === params.status);
      list = [...list].sort((a, b) => b.rating - a.rating);
      return { success: true, data: list, count: list.length };
    }

    /* ─ auth.php ─ */
    if (file === 'auth.php') {
      const users = getData('users', DEMO_USERS);
      if (action === 'login') {
        const u = users.find(u => u.email === body?.email && u.password === body?.password);
        if (!u) return { success: false, message: 'Invalid email or password. Try admin@luxedrive.in / admin123' };
        const { password: _, ...safeUser } = u;
        return { success: true, user: safeUser, token: makeToken(u.id) };
      }
      if (action === 'register') {
        if (!body?.name || !body?.email || !body?.password)
          return { success: false, message: 'All fields are required' };
        if (body.password.length < 6)
          return { success: false, message: 'Password must be at least 6 characters' };
        if (users.find(u => u.email === body.email))
          return { success: false, message: 'Email already registered' };
        const nextId = getData('next_user_id', 3);
        const newUser = { id: nextId, name: body.name, email: body.email, password: body.password, phone: body.phone || '', role: 'user' };
        users.push(newUser);
        setData('users', users);
        setData('next_user_id', nextId + 1);
        const { password: _, ...safeUser } = newUser;
        return { success: true, user: safeUser, token: makeToken(newUser.id) };
      }
    }

    /* ─ bookings.php ─ */
    if (file === 'bookings.php') {
      const bookings = getData('bookings', []);
      const vehicles = getData('vehicles', VEHICLES_SEED);

      if (action === 'create') {
        if (!body?.user_id || !body?.vehicle_id || !body?.pickup_date || !body?.return_date)
          return { success: false, message: 'Missing required booking fields' };
        const vehicle = vehicles.find(v => v.id === parseInt(body.vehicle_id));
        if (!vehicle) return { success: false, message: 'Vehicle not found' };
        if (vehicle.status !== 'available') return { success: false, message: 'Vehicle is not available' };
        const d1 = new Date(body.pickup_date), d2 = new Date(body.return_date);
        if (d2 <= d1) return { success: false, message: 'Return date must be after pickup date' };
        const days = Math.round((d2 - d1) / 86400000);
        const total = days * vehicle.price_per_day;
        const nextId = getData('next_booking_id', 1);
        const booking = {
          id: nextId, user_id: parseInt(body.user_id), vehicle_id: vehicle.id,
          brand: vehicle.brand, model: vehicle.model, year: vehicle.year,
          category: vehicle.category, image_url: vehicle.image_url,
          pickup_date: body.pickup_date, return_date: body.return_date,
          total_days: days, total_amount: total,
          status: 'confirmed', notes: body.notes || '',
          created_at: new Date().toISOString()
        };
        bookings.push(booking);
        setData('bookings', bookings);
        setData('next_booking_id', nextId + 1);
        return { success: true, booking_id: nextId, total_amount: total, message: 'Booking confirmed!' };
      }

      if (action === 'user') {
        const uid = parseInt(params.user_id || body?.user_id);
        const userBookings = bookings.filter(b => b.user_id === uid)
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        return { success: true, data: userBookings, count: userBookings.length };
      }

      if (action === 'cancel') {
        const idx = bookings.findIndex(b => b.id === id);
        if (idx === -1) return { success: false, message: 'Booking not found' };
        if (!['pending', 'confirmed'].includes(bookings[idx].status))
          return { success: false, message: 'Only pending or confirmed bookings can be cancelled' };
        bookings[idx].status = 'cancelled';
        setData('bookings', bookings);
        return { success: true, message: 'Booking cancelled successfully' };
      }

      if (action === 'list') {
        const enriched = bookings.map(b => {
          const v = vehicles.find(v => v.id === b.vehicle_id) || {};
          return { ...b, brand: v.brand, model: v.model, year: v.year, category: v.category, image_url: v.image_url };
        }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        return { success: true, data: enriched, count: enriched.length };
      }
    }

    /* ─ admin.php ─ */
    if (file === 'admin.php') {
      const vehicles = getData('vehicles', VEHICLES_SEED);
      const bookings = getData('bookings', []);
      const users    = getData('users', DEMO_USERS);
      if (action === 'stats') {
        return {
          success: true,
          data: {
            total_vehicles:  vehicles.length,
            available:       vehicles.filter(v => v.status === 'available').length,
            total_bookings:  bookings.length,
            total_revenue:   bookings.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.total_amount, 0),
            total_users:     users.length,
            pending_bookings: bookings.filter(b => b.status === 'pending').length
          }
        };
      }
      if (action === 'bookings') {
        const enriched = bookings.map(b => {
          const v = vehicles.find(v => v.id === b.vehicle_id) || {};
          const u = users.find(u => u.id === b.user_id) || {};
          return { ...b, brand: v.brand, model: v.model, year: v.year, category: v.category, image_url: v.image_url, user_name: u.name, user_email: u.email };
        }).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        return { success: true, data: enriched };
      }
      if (action === 'vehicles') return { success: true, data: vehicles };
      if (action === 'users')    return { success: true, data: users.map(({ password: _, ...u }) => u) };
      if (action === 'add_vehicle') {
        const v = { ...body, id: vehicles.length + 1, rating: body.rating || 4.5, status: body.status || 'available', features: body.features || [] };
        vehicles.push(v); setData('vehicles', vehicles);
        return { success: true, id: v.id, message: 'Vehicle added' };
      }
      if (action === 'update_vehicle') {
        const idx = vehicles.findIndex(v => v.id === id);
        if (idx === -1) return { success: false, message: 'Vehicle not found' };
        vehicles[idx] = { ...vehicles[idx], ...body, id };
        setData('vehicles', vehicles);
        return { success: true, message: 'Vehicle updated' };
      }
      if (action === 'delete_vehicle') {
        const idx = vehicles.findIndex(v => v.id === id);
        if (idx === -1) return { success: false, message: 'Vehicle not found' };
        vehicles.splice(idx, 1); setData('vehicles', vehicles);
        return { success: true, message: 'Vehicle deleted' };
      }
      if (action === 'update_booking') {
        const bkgs = getData('bookings', []);
        const idx  = bkgs.findIndex(b => b.id === id);
        if (idx === -1) return { success: false, message: 'Booking not found' };
        bkgs[idx] = { ...bkgs[idx], ...body, id };
        setData('bookings', bkgs);
        return { success: true, message: 'Booking updated' };
      }
    }

    return { success: false, message: 'Unknown endpoint: ' + endpoint };
  }

  /* ── Override global apiCall to intercept ALL fetch calls ── */
  window.apiCall = async function (endpoint, method = 'GET', body = null) {
    // tiny artificial delay for realistic UX
    await new Promise(r => setTimeout(r, 180));
    try {
      const result = handleRequest(endpoint, method, body);
      return result;
    } catch (err) {
      console.error('[MockAPI] Error:', err);
      return { success: false, message: 'Mock API error: ' + err.message };
    }
  };

  console.info('%c✅ LuxeDrive Mock API loaded – no backend needed!', 'color:#d4a017;font-weight:bold;font-size:13px;');
})();
