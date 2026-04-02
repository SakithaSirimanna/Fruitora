<?php
header("Content-Type: application/json");
require_once '../db_config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id'])) {
    try {
        $stmt = $pdo->prepare("DELETE FROM products WHERE id = ?");
        $stmt->execute([$data['id']]);
        echo json_encode(["success" => true]);
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>