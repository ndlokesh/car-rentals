<?php
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$action = $_GET['action'] ?? '';
$id = $_GET['id'] ?? null;

switch ($action) {
    case 'list':
        listVehicles($conn);
        break;
    case 'detail':
        getVehicle($conn, $id);
        break;
    case 'search':
        searchVehicles($conn);
        break;
    case 'add':
        addVehicle($conn);
        break;
    case 'update':
        updateVehicle($conn, $id);
        break;
    case 'delete':
        deleteVehicle($conn, $id);
        break;
    default:
        listVehicles($conn);
}

function listVehicles($conn) {
    $category = $_GET['category'] ?? '';
    $status = $_GET['status'] ?? '';
    
    $sql = "SELECT * FROM vehicles WHERE 1=1";
    $params = [];
    $types = '';
    
    if ($category) {
        $sql .= " AND category = ?";
        $params[] = $category;
        $types .= 's';
    }
    
    if ($status) {
        $sql .= " AND status = ?";
        $params[] = $status;
        $types .= 's';
    }
    
    $sql .= " ORDER BY rating DESC";
    
    $stmt = $conn->prepare($sql);
    if ($params) {
        $stmt->bind_param($types, ...$params);
    }
    $stmt->execute();
    $result = $stmt->get_result();
    
    $vehicles = [];
    while ($row = $result->fetch_assoc()) {
        $row['features'] = explode(',', $row['features']);
        $row['price_per_day'] = (float)$row['price_per_day'];
        $vehicles[] = $row;
    }
    
    echo json_encode(['success' => true, 'data' => $vehicles, 'count' => count($vehicles)]);
}

function getVehicle($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Vehicle ID required']);
        return;
    }
    
    $stmt = $conn->prepare("SELECT * FROM vehicles WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        echo json_encode(['success' => false, 'message' => 'Vehicle not found']);
        return;
    }
    
    $vehicle = $result->fetch_assoc();
    $vehicle['features'] = explode(',', $vehicle['features']);
    $vehicle['price_per_day'] = (float)$vehicle['price_per_day'];
    
    echo json_encode(['success' => true, 'data' => $vehicle]);
}

function searchVehicles($conn) {
    $query = '%' . trim($_GET['q'] ?? '') . '%';
    
    $stmt = $conn->prepare("SELECT * FROM vehicles WHERE (brand LIKE ? OR model LIKE ? OR category LIKE ?) ORDER BY rating DESC");
    $stmt->bind_param("sss", $query, $query, $query);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $vehicles = [];
    while ($row = $result->fetch_assoc()) {
        $row['features'] = explode(',', $row['features']);
        $row['price_per_day'] = (float)$row['price_per_day'];
        $vehicles[] = $row;
    }
    
    echo json_encode(['success' => true, 'data' => $vehicles]);
}

function addVehicle($conn) {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $required = ['brand', 'model', 'year', 'category', 'seats', 'price_per_day'];
    foreach ($required as $field) {
        if (empty($input[$field])) {
            echo json_encode(['success' => false, 'message' => "Field '$field' is required"]);
            return;
        }
    }
    
    $features = is_array($input['features']) ? implode(',', $input['features']) : ($input['features'] ?? '');
    
    $stmt = $conn->prepare("INSERT INTO vehicles (brand, model, year, category, seats, transmission, fuel_type, price_per_day, rating, status, image_url, features, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssissssddssss",
        $input['brand'], $input['model'], $input['year'], $input['category'],
        $input['seats'], $input['transmission'] ?? 'Automatic', $input['fuel_type'] ?? 'Petrol',
        $input['price_per_day'], $input['rating'] ?? 4.5, $input['status'] ?? 'available',
        $input['image_url'] ?? '', $features, $input['description'] ?? ''
    );
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Vehicle added successfully', 'id' => $conn->insert_id]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to add vehicle']);
    }
}

function updateVehicle($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Vehicle ID required']);
        return;
    }
    
    $input = json_decode(file_get_contents('php://input'), true);
    $features = is_array($input['features']) ? implode(',', $input['features']) : ($input['features'] ?? '');
    
    $stmt = $conn->prepare("UPDATE vehicles SET brand=?, model=?, year=?, category=?, seats=?, transmission=?, fuel_type=?, price_per_day=?, rating=?, status=?, image_url=?, features=?, description=? WHERE id=?");
    $stmt->bind_param("ssissssddssssi",
        $input['brand'], $input['model'], $input['year'], $input['category'],
        $input['seats'], $input['transmission'], $input['fuel_type'],
        $input['price_per_day'], $input['rating'], $input['status'],
        $input['image_url'], $features, $input['description'], $id
    );
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Vehicle updated successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to update vehicle']);
    }
}

function deleteVehicle($conn, $id) {
    if (!$id) {
        echo json_encode(['success' => false, 'message' => 'Vehicle ID required']);
        return;
    }
    
    $stmt = $conn->prepare("DELETE FROM vehicles WHERE id = ?");
    $stmt->bind_param("i", $id);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Vehicle deleted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to delete vehicle']);
    }
}
?>
