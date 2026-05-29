<?php
require_once __DIR__ . '/db.php';
if (!isset($conn) || !$conn) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection error"]);
    exit;
}
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method == 'POST') {
    // Buat Pesanan Baru
    $data = json_decode(file_get_contents("php://input"), true);
    $user_id = isset($data['user_id']) ? (int)$data['user_id'] : 0;
    $cart = isset($data['cart']) && is_array($data['cart']) ? $data['cart'] : [];
    $total = isset($data['total']) ? (float)$data['total'] : 0;

    if ($user_id <= 0 || empty($cart) || $total <= 0) {
        echo json_encode(["status" => "error", "message" => "Data pesanan tidak valid"]);
        exit;
    }

    // 1. Simpan Order Header
    $sqlOrder = "INSERT INTO orders (user_id, total_price) VALUES ($user_id, $total)";
    if (!$conn->query($sqlOrder)) {
        echo json_encode(["status" => "error", "message" => "Gagal menyimpan order"]);
        exit;
    }
    $order_id = $conn->insert_id;

    // 2. Simpan Detail & Kurangi Stok
    foreach ($cart as $item) {
        $productId = isset($item['id']) ? (int)$item['id'] : 0;
        $qty = isset($item['quantity']) ? (int)$item['quantity'] : 0;
        $price = isset($item['price']) ? (float)$item['price'] : 0;
        if ($productId <= 0 || $qty <= 0 || $price < 0) {
            continue;
        }

        $sqlItem = "INSERT INTO order_items (order_id, product_id, quantity, price) 
                    VALUES ($order_id, $productId, $qty, $price)";
        $conn->query($sqlItem);

        // Update Stok
        $sqlUpdate = "UPDATE products SET stock = GREATEST(stock - $qty, 0) WHERE id = $productId";
        $conn->query($sqlUpdate);
    }
    echo json_encode(["status" => "success"]);
}

if ($method == 'GET') {
    // Lihat History (Admin lihat semua, User lihat punya sendiri)
    $user_id = isset($_GET['user_id']) ? $_GET['user_id'] : null;
    $is_admin = isset($_GET['is_admin']) ? $_GET['is_admin'] : 'false';

    if ($is_admin === 'true') {
        $sql = "SELECT orders.*, users.username FROM orders JOIN users ON orders.user_id = users.id ORDER BY order_date DESC";
    } else {
        if ($user_id === null || !is_numeric($user_id)) {
            echo json_encode([]);
            exit;
        }
        $user_id = (int)$user_id;
        $sql = "SELECT * FROM orders WHERE user_id = $user_id ORDER BY order_date DESC";
    }
    
    $result = $conn->query($sql);
    $orders = [];
    while($row = $result->fetch_assoc()) {
        $orders[] = $row;
    }
    echo json_encode($orders);
}
?>