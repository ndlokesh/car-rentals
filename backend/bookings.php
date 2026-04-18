<?php
require_once 'db.php';

$action = $_GET['action'] ?? '';

switch ($action) {
    case 'create':
        createBooking($conn);
        break;
    case 'list':
        listBookings($conn);
        break;
    case 'user':
        userBookings($conn);
        break;
    case 'detail':
        bookingDetail($conn, $_GET['id'] ?? null);
        break;
    case 'update_status':
        updateStatus($conn, $_GET['id'] ?? null);
        break;
    case 'cancel':
        cancelBooking($conn, $_GET['id'] ?? null);
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function createBooking($conn) {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $user_id    = $input['user_id'] ?? null;
    $vehicle_id = $input['vehicle_id'] ?? null;
    $pickup     = $input['pickup_date'] ?? '';
    $return     = $input['return_date'] ?? '';
    $notes      = $input['notes'] ?? '';
    
    if (!$user_id || !$vehicle_id || !$pickup || !$return) {
        echo json_encode(['success' => false, 'message' => 'All required fields must be provided']);
        return;
    }
    
    $pickup_dt = new DateTime($pickup);
    $return_dt = new DateTime($return);
    
    if ($return_dt <= $pickup_dt) {
        echo json_encode(['success' => false, 'message' => 'Return date must be after pickup date']);
        return;
    }
    
    $days = $pickup_dt->diff($return_dt)->days;
    
    // Check vehicle availability
    $stmt = $conn->prepare("SELECT price_per_day, status FROM vehicles WHERE id = ?");
    $stmt->bind_param("i", $vehicle_id);
    $stmt->execute();
    $vehicle = $stmt->get_result()->fetch_assoc();
    
    if (!$vehicle) {
        echo json_encode(['success' => false, 'message' => 'Vehicle not found']);
        return;
    }
    
    if ($vehicle['status'] !== 'available') {
        echo json_encode(['success' => false, 'message' => 'Vehicle is not available for booking']);
        return;
    }
    
    // Check for conflicting bookings
    $conflict = $conn->prepare("SELECT id FROM bookings WHERE vehicle_id = ? AND status NOT IN ('cancelled','completed') AND NOT (return_date <= ? OR pickup_date >= ?)");
    $conflict->bind_param("iss", $vehicle_id, $pickup, $return);
    $conflict->execute();
    if ($conflict->get_result()->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Vehicle is already booked for selected dates']);
        return;
    }
    
    $total = $days * $vehicle['price_per_day'];
    
    $stmt = $conn->prepare("INSERT INTO bookings (user_id, vehicle_id, pickup_date, return_date, total_days, total_amount, notes) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("iissids", $user_id, $vehicle_id, $pickup, $return, $days, $total, $notes);
    
    if ($stmt->execute()) {
        $booking_id = $conn->insert_id;
        echo json_encode([
            'success' => true, 
            'message' => 'Booking confirmed successfully!', 
            'booking_id' => $booking_id,
            'total_amount' => $total,
            'total_days' => $days
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Booking failed. Please try again.']);
    }
}

function listBookings($conn) {
    $status = $_GET['status'] ?? '';
    
    $sql = "SELECT b.*, u.name as user_name, u.email as user_email, u.phone as user_phone,
                   v.brand, v.model, v.year, v.image_url, v.category
            FROM bookings b
            JOIN users u ON b.user_id = u.id
            JOIN vehicles v ON b.vehicle_id = v.id
            WHERE 1=1";
    
    $params = [];
    $types = '';
    
    if ($status) {
        $sql .= " AND b.status = ?";
        $params[] = $status;
        $types .= 's';
    }
    
    $sql .= " ORDER BY b.created_at DESC";
    
    $stmt = $conn->prepare($sql);
    if ($params) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    $result = $stmt->get_result();
    
    $bookings = [];
    while ($row = $result->fetch_assoc()) {
        $row['total_amount'] = (float)$row['total_amount'];
        $bookings[] = $row;
    }
    
    echo json_encode(['success' => true, 'data' => $bookings]);
}

function userBookings($conn) {
    $user_id = $_GET['user_id'] ?? null;
    if (!$user_id) {
        echo json_encode(['success' => false, 'message' => 'User ID required']);
        return;
    }
    
    $stmt = $conn->prepare("SELECT b.*, v.brand, v.model, v.year, v.image_url, v.category, v.price_per_day
                            FROM bookings b JOIN vehicles v ON b.vehicle_id = v.id
                            WHERE b.user_id = ? ORDER BY b.created_at DESC");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $bookings = [];
    while ($row = $result->fetch_assoc()) {
        $row['total_amount'] = (float)$row['total_amount'];
        $bookings[] = $row;
    }
    
    echo json_encode(['success' => true, 'data' => $bookings]);
}

function bookingDetail($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Booking ID required']);
        return;
    }
    
    $stmt = $conn->prepare("SELECT b.*, u.name as user_name, u.email as user_email, u.phone as user_phone,
                                   v.brand, v.model, v.year, v.image_url, v.category, v.fuel_type, v.transmission
                            FROM bookings b
                            JOIN users u ON b.user_id = u.id
                            JOIN vehicles v ON b.vehicle_id = v.id
                            WHERE b.id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        echo json_encode(['success' => false, 'message' => 'Booking not found']);
        return;
    }
    
    $booking = $result->fetch_assoc();
    $booking['total_amount'] = (float)$booking['total_amount'];
    echo json_encode(['success' => true, 'data' => $booking]);
}

function updateStatus($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Booking ID required']);
        return;
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    $status = $input['status'] ?? '';
    $payment_status = $input['payment_status'] ?? null;
    
    if ($payment_status) {
        $stmt = $conn->prepare("UPDATE bookings SET status=?, payment_status=? WHERE id=?");
        $stmt->bind_param("ssi", $status, $payment_status, $id);
    } else {
        $stmt = $conn->prepare("UPDATE bookings SET status=? WHERE id=?");
        $stmt->bind_param("si", $status, $id);
    }
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Booking status updated']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Update failed']);
    }
}

function cancelBooking($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Booking ID required']);
        return;
    }
    
    $stmt = $conn->prepare("UPDATE bookings SET status='cancelled', payment_status='refunded' WHERE id=?");
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Booking cancelled successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Cancellation failed']);
    }
}
?>
