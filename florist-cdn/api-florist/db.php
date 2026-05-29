<?php
// Header ini WAJIB ada agar React bisa mengakses PHP
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: *");
header("Content-Type: application/json; charset=UTF-8");

mysqli_report(MYSQLI_REPORT_OFF);

$host = "localhost";
$user = "root";
$pass = "";
$dbName = "db_florist";

$serverConn = new mysqli($host, $user, $pass);
if ($serverConn->connect_error) {
    echo json_encode(["status" => "error", "message" => "Koneksi MySQL gagal"]);
    exit();
}

$serverConn->set_charset("utf8mb4");
$serverConn->query("CREATE DATABASE IF NOT EXISTS `$dbName` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci");
$serverConn->select_db($dbName);

$serverConn->query("CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'customer') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)");

$serverConn->query("CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10, 2),
    description TEXT,
    image VARCHAR(255),
    stock INT DEFAULT 10
)");

$serverConn->query("CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_price DECIMAL(10, 2),
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (user_id) REFERENCES users(id)
)");

$serverConn->query("CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    price DECIMAL(10, 2),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
)");

$userCountResult = $serverConn->query("SELECT COUNT(*) AS total FROM users");
$userCount = $userCountResult ? (int)$userCountResult->fetch_assoc()['total'] : 0;
if ($userCount === 0) {
    $serverConn->query("INSERT INTO users (username, password, role) VALUES
        ('admin', 'admin123', 'admin'),
        ('reva', 'user123', 'customer')
    ");
}

$productCountResult = $serverConn->query("SELECT COUNT(*) AS total FROM products");
$productCount = $productCountResult ? (int)$productCountResult->fetch_assoc()['total'] : 0;
if ($productCount === 0) {
    $serverConn->query("INSERT INTO products (name, category, price, description, image, stock) VALUES
        ('Retro B-ready', 'Bouquet', 95000, 'In the bouquet: 3 pcs Red Roses...', '/public/Retro B-ready.jpg', 5),
        ('Jajan Bouquet', 'Bouquet', 80000, '-', '/public/Jajan Bouquet.jpg', 0),
        ('Sunset B-ready', 'Bouquet', 125000, '-', '/public/Sunset B-ready Bouquet.jpg', 10)
    ");
}

$conn = $serverConn;
?>