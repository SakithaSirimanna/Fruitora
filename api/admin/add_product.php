<?php
header("Content-Type: application/json");
require_once '../db_config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!empty($data['name']) && !empty($data['price'])) {
    try {
        $sql = "INSERT INTO products (name, category_id, price, old_price, image, badge, stock, description) 
                VALUES (:name, :category_id, :price, :old_price, :image, :badge, :stock, :description)";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':name'        => $data['name'],
            ':category_id' => $data['category_id'],
            ':price'       => $data['price'],
            ':old_price'   => $data['old_price'] ?? null,
            ':image'       => $data['image'] ?? 'uploads/default.jpg',
            ':badge'       => $data['badge'] ?? '',
            ':stock'       => $data['stock'] ?? 100,
            ':description' => $data['description'] ?? ''
        ]);

        echo json_encode(["success" => true, "order_id" => $pdo->lastInsertId()]);
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "message" => $e->getMessage()]);
    }
}
?>