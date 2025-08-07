<?php
include "../connection.php";

header("Content-Type: application/json");

$result = $mysqli->query("SELECT p.id, p.title, p.content, p.user_id, COUNT(c.id) AS comment_count FROM posts p LEFT JOIN
 comments c ON p.id = c.post_id GROUP BY p.id ORDER BY p.id DESC");

$posts = [];

$row = $result->fetch_assoc();
while($row){
    $posts[] = $row;
    $row = $result->fetch_assoc();
}

echo json_encode($posts);
?>