<?php
include "../connection.php";

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if(!isset($data["id"])){
    http_response_code((500));
    echo json_encode(["status" => "error", "message" => "Id is required"]);
    exit;
}

if(!isset($data["content"])){
    http_response_code((500));
    echo json_encode(["status" => "error", "message" => "Content is required"]);
    exit;
}

$id = $data["id"];
$content = $data['content'];

$result = $mysqli->query("SELECT id FROM comments WHERE id = $id");

if ($result->num_rows === 0) {
    http_response_code(404);
    echo json_encode(["status" => "error", "message" => "Comment doesn't exist"]);
    exit;
}

$statement = $mysqli->prepare("UPDATE comments SET content=? WHERE id=?");
$statement->bind_param("si", $content, $id);
$statement->execute();


echo json_encode(["status" => "success", "message" => "Updated comment successfully"]);
?>