<?php
// Izinkan akses dari port Vite kamu
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// PENTING: Tangani request OPTIONS (Preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
// ... header dan pengecekan OPTIONS tetap sama ...

$host = "localhost";
$user = "root";
$pass = "";
$db   = "db_florist"; // Nama database yang benar

// PERBAIKAN: Gunakan variabel $db sesuai dengan definisi di atas
$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    header('Content-Type: application/json');
    die(json_encode(["status" => "error", "message" => "Koneksi Gagal: " . mysqli_connect_error()]));
}
?>