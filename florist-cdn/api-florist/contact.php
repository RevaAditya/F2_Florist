<?php
// Memanggil koneksi database
require_once __DIR__ . '/db.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

// Handle CORS preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if (!isset($conn)) {
    echo json_encode(["status" => "error", "message" => "Koneksi DB gagal"]);
    exit();
}

// Menangkap data dari React
$data = json_decode(file_get_contents("php://input"));

if (isset($data->name) && isset($data->email) && isset($data->message)) {
    $name = $conn->real_escape_string($data->name);
    $email = $conn->real_escape_string($data->email);
    $message = $conn->real_escape_string($data->message);
    
    // Simpan ke tabel contacts
    $sql = "INSERT INTO contacts (name, email, message) VALUES ('$name', '$email', '$message')";
    
    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Pesan terkirim"]);
    } else {
        // Akan mengembalikan error dari MySQL jika gagal
        echo json_encode(["status" => "error", "message" => "Gagal simpan: " . $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Data tidak lengkap"]);
}
?>