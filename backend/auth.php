<?php
require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);

// Get action from request
$action = $_GET['action'] ?? $input['action'] ?? '';

switch ($action) {
    case 'register':
        register($conn, $input);
        break;
    case 'login':
        login($conn, $input);
        break;
    case 'logout':
        logout();
        break;
    case 'check':
        checkAuth($conn);
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Invalid action']);
}

function register($conn, $input) {
    $name  = trim($input['name'] ?? '');
    $email = trim($input['email'] ?? '');
    $pass  = $input['password'] ?? '';
    $phone = trim($input['phone'] ?? '');

    if (!$name || !$email || !$pass) {
        echo json_encode(['success' => false, 'message' => 'Name, email and password are required']);
        return;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['success' => false, 'message' => 'Invalid email format']);
        return;
    }

    if (strlen($pass) < 6) {
        echo json_encode(['success' => false, 'message' => 'Password must be at least 6 characters']);
        return;
    }

    // Check existing email
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    if ($stmt->get_result()->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        return;
    }

    $hash = password_hash($pass, PASSWORD_BCRYPT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $name, $email, $hash, $phone);

    if ($stmt->execute()) {
        $userId = $conn->insert_id;
        $token = bin2hex(random_bytes(32));
        $userData = ['id' => $userId, 'name' => $name, 'email' => $email, 'role' => 'customer'];
        echo json_encode(['success' => true, 'message' => 'Registration successful', 'token' => $token, 'user' => $userData]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed']);
    }
}

function login($conn, $input) {
    $email = trim($input['email'] ?? '');
    $pass  = $input['password'] ?? '';

    if (!$email || !$pass) {
        echo json_encode(['success' => false, 'message' => 'Email and password are required']);
        return;
    }

    $stmt = $conn->prepare("SELECT id, name, email, password, role, phone FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid email or password']);
        return;
    }

    $user = $result->fetch_assoc();

    if (!password_verify($pass, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Invalid email or password']);
        return;
    }

    $token = bin2hex(random_bytes(32));
    unset($user['password']);

    echo json_encode(['success' => true, 'message' => 'Login successful', 'token' => $token, 'user' => $user]);
}

function logout() {
    echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
}

function checkAuth($conn) {
    $headers = getallheaders();
    $auth = $headers['Authorization'] ?? '';
    
    if (!$auth) {
        echo json_encode(['success' => false, 'message' => 'Not authenticated']);
        return;
    }
    
    echo json_encode(['success' => true, 'message' => 'Authenticated']);
}
?>
