<?php
// Memanggil koneksi database dari file db.php
require_once __DIR__ . '/db.php';

if (!isset($conn)) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection not initialized']);
    exit;
}

// Konfigurasi Header CORS & JSON
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

$method = $_SERVER['REQUEST_METHOD'];

// Menangani request preflight dari React (CORS)
if ($method == 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($method == 'POST') {
    // Menangkap data JSON dari React
    $data = json_decode(file_get_contents("php://input"), true);

    if (isset($data['username']) && isset($data['password'])) {
        $username = $conn->real_escape_string($data['username']);
        $password = $conn->real_escape_string($data['password']);

        // 1. Cek apakah username sudah dipakai oleh orang lain
        $checkSql = "SELECT id FROM users WHERE username = '$username'";
        $checkResult = $conn->query($checkSql);

        if ($checkResult && $checkResult->num_rows > 0) {
            echo json_encode(["status" => "error", "message" => "Username '$username' sudah terdaftar! Silakan gunakan username lain."]);
            exit();
        }

        // 2. Simpan user baru ke database secara otomatis sebagai 'customer'
        // Jika Anda memakai kolom provider untuk social login, bisa tambahkan: provider = 'local'
        $sql = "INSERT INTO users (username, password, role) VALUES ('$username', '$password', 'customer')";

        if ($conn->query($sql) === TRUE) {
            echo json_encode(["status" => "success", "message" => "Pendaftaran berhasil!"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Gagal menyimpan ke database: " . $conn->error]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Mohon lengkapi Username dan Password."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method not allowed"]);
}
?>