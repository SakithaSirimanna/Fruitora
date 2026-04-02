<?php
header("Content-Type: application/json");
require_once '../db_config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id'])) {
    try {
        $sql = "UPDATE products SET 
                name = :name, 
                price = :price, 
                old_price = :old_price,
                category_id = :category_id,
                stock = :stock,
                badge = :badge
                WHERE id = :id";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':name'        => $data['name'],
            ':price'       => $data['price'],
            ':old_price'   => $data['old_price'],
            ':category_id' => $data['category_id'],
            ':stock'       => $data['stock'],
            ':badge'       => $data['badge'],
            ':id'          => $data['id']
        ]);

        echo json_encode(["success" => true]);
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>