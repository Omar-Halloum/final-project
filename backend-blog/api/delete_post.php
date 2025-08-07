<?php
include "../connection.php";

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

if(!isset($data["id"])){
    http_response_code((500));
    echo json_encode(["status" => "error", "message" => "Id is required"]);
    exit;
}

$id = $data["id"];

$result = $mysqli->query("SELECT id FROM posts WHERE id = $id");

if ($result->num_rows === 0) {
    http_response_code(404);
    echo json_encode(["status" => "error", "message" => "Post doesn't exist"]);
    exit;
}

$statementComments = $mysqli->prepare("DELETE FROM comments WHERE post_id = ?");
$statementComments->bind_param("i", $id);
$statementComments->execute();

$statement = $mysqli->prepare("DELETE FROM posts WHERE id=?");
$statement->bind_param("i", $id);
$statement->execute();

echo json_encode(["status" => "success", "message" => "Deleted post successfully"]);
?>