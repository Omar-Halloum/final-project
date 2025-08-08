<?php
include "../connection.php";

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["user_id"])) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "User id is required"]);
    exit;
}

$user_id = $data["user_id"];

$result = $mysqli->query("SELECT * FROM posts WHERE user_id = $user_id ORDER BY id DESC LIMIT 10");

if ($result->num_rows === 0) {
    http_response_code(404);
    echo json_encode(["status" => "error", "message" => "User has no posts"]);
    exit;
}

$posts = [];

$row = $result->fetch_assoc();
while ($row) {
    $posts[] = $row;
    $row = $result->fetch_assoc();
}


echo json_encode($posts);
?>
