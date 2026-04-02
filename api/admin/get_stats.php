<?php
header("Content-Type: application/json");
require_once '../db_config.php';

try {
    // 1. Count Total Products
    $prod = $pdo->query("SELECT COUNT(*) as total FROM products")->fetch();
    
    // 2. Count Total Orders
    $orderCount = $pdo->query("SELECT COUNT(*) as total FROM orders")->fetch();
    
    // 3. Sum Total Revenue from all orders
    $revenue = $pdo->query("SELECT SUM(total_amount) as total FROM orders")->fetch();

    echo json_encode([
        "total_products" => (int)$prod['total'],
        "total_orders"   => (int)$orderCount['total'],
        "total_revenue"  => (float)($revenue['total'] ?? 0)
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>