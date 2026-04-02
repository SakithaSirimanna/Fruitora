<?php
header("Content-Type: application/json");
require_once 'db_config.php';

try {
    $stmt = $pdo->query("SELECT id, name, icon, description FROM categories");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
} catch(PDOException $e) {
    echo json_encode([]);
}
?>