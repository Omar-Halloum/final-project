<?php
include "../connection.php";

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data["id"])) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Id is required"]);
    exit;
}

$id = $data["id"];

$postResult = $mysqli->query("SELECT * FROM posts WHERE id = $id");

if ($postResult->num_rows === 0) {
    http_response_code(404);
    echo json_encode(["status" => "error", "message" => "Post not found"]);
    exit;
}

$post = $postResult->fetch_assoc();

$commentsResult = $mysqli->query("SELECT * FROM comments WHERE post_id = $id ORDER BY id DESC LIMIT 15");

$comments = [];

$row = $commentsResult->fetch_assoc();
while ($row) {
    $comments[] = $row;
    $row = $commentsResult->fetch_assoc();
}

$result = [
    "post" => $post,
    "comments" => $comments
];


echo json_encode($result);
?>