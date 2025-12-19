<?php
// DATABASE CONNECTION
$host = "localhost";     
$user = "root";          
$pass = "";              
$dbname = "poisoo_db";    

$conn = new mysqli($host, $user, $pass, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Database Connection Failed: " . $conn->connect_error);
}
else{
    //echo "Database connection successful!";
}
?>