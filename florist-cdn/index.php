<?php
/**
 * XAMPP entrypoint:
 * Redirect project root to Vite production build output.
 */
$distPath = __DIR__ . DIRECTORY_SEPARATOR . 'dist' . DIRECTORY_SEPARATOR . 'index.html';

if (file_exists($distPath)) {
    header('Location: /florist-cdn/dist/');
    exit;
}

http_response_code(500);
header('Content-Type: text/plain; charset=UTF-8');
echo "dist build belum ada. Jalankan: npm run build";
?>
