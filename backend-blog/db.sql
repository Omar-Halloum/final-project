CREATE TABLE users(
    id int auto_increment primary key,
    name VARCHAR(255),
    email VARCHAR(255)
);


CREATE TABLE posts(
    id int auto_increment primary key,
    title VARCHAR(255),
    content TEXT,
    user_id int,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE comments(
    id int auto_increment primary key,
    content TEXT,
    post_id int,
    user_id int,
    FOREIGN KEY (post_id) REFERENCES posts(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);


INSERT INTO users (id, name, email) VALUES
(1, 'Omar', 'omar@gmail.com'),
(2, 'Ahmad', 'ahmad@hotmail.com'),
(3, 'Sara', 'sara@gmail.com'),
(4, 'Ali', 'ali@gmail.com'),
(5, 'Yara', 'yara@hotmail.com');


INSERT INTO posts (id, title, content, user_id) VALUES
(1, 'First Post', 'This is the first post.', 1),
(2, 'Second Post', 'This is the second post.', 2),
(3, 'Third Post', 'This is the third post.', 1),
(4, 'Fourth Post', 'This is the fourth post.', 5),
(5, 'Fifth Post', 'This is the fifth post.', 3),
(6, 'Sixth Post', 'This is the sixth post.', 4),
(7, 'Seventh Post', 'This is the seventh post.', 2);


INSERT INTO comments (id, content, post_id, user_id) VALUES
(1, 'This is the first comment', 1, 2),
(2, 'This is the second comment', 1, 3),
(3, 'This is the third comment', 7, 5),
(4, 'This is the fourth comment', 4, 1),
(5, 'This is the fifth comment', 2, 1),
(6, 'This is the sixth comment', 2, 3),
(7, 'This is the seventh comment', 1, 4),
(8, 'This is the eighth comment', 6, 3),
(9, 'This is the nineth comment', 5, 5),
(10, 'This is the tenth comment', 6, 4);