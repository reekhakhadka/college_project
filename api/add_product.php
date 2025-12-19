<?php
require "../config/db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$name              = $data['name'] ?? '';
$sku               = $data['sku'] ?? '';
$barcode           = $data['barcode'] ?? '';
$description       = $data['description'] ?? '';
$price             = $data['price'] ?? 0;
$discounted_price  = $data['discountedPrice'] ?? null;
$charge_tax        = !empty($data['chargeTax']) ? 1 : 0;
$in_stock          = !empty($data['inStock']) ? 1 : 0;
$quantity          = $data['quantity'] ?? 0;
$vendor            = $data['vendor'] ?? '';
$category          = $data['category'] ?? '';
$collection        = $data['collection'] ?? '';
$status            = $data['status'] ?? 'Draft';
$tags              = isset($data['tags']) ? implode(',', $data['tags']) : '';

if (!$name || !$price) {
    echo json_encode([
        "success" => false,
        "message" => "Product name and price are required"
    ]);
    exit;
}

$sql = "INSERT INTO products
(name, sku, barcode, description, price, discounted_price, charge_tax, in_stock, quantity, vendor, category, collection, status, tags)
VALUES
(:name, :sku, :barcode, :description, :price, :discounted_price, :charge_tax, :in_stock, :quantity, :vendor, :category, :collection, :status, :tags)";

$stmt = $pdo->prepare($sql);
$stmt->execute([
    ":name" => $name,
    ":sku" => $sku,
    ":barcode" => $barcode,
    ":description" => $description,
    ":price" => $price,
    ":discounted_price" => $discounted_price,
    ":charge_tax" => $charge_tax,
    ":in_stock" => $in_stock,
    ":quantity" => $quantity,
    ":vendor" => $vendor,
    ":category" => $category,
    ":collection" => $collection,
    ":status" => $status,
    ":tags" => $tags
]);

echo json_encode([
    "success" => true,
    "message" => "Product added successfully"
]);
