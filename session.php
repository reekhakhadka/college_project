<?php
session_start();

if (!isset($_SESSION["user_id"])) {
    echo json_encode(["loggedIn" => false]);
    exit;
}

echo json_encode([
    "loggedIn" => true,
    "username" => $_SESSION["username"]
]);
?>
