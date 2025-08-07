<?php

$host = "localhost";
$username = "root";
$password = "";
$database = "simple_blog";

$mysqli = new mysqli($host, $username, $password, $database);

if($mysqli->connect_error){
    header("Content-Type: aplication/json");
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Failed to connect to database"
    ]);
    exit;
}

?>