<?php

$mySQLconnect = new mysqli("localhost", "root", "", "crud1");

if ($mySQLconnect->connect_error) {
    echo "Wystąpił bład i nie udalo się połaczyć z bazą danych: " .$mySQLconnect->connect_error;
}else{
    echo "Połączono dobrze </br>";

    $sql = 'SELECT * FROM users';
    $result = $mySQLconnect->query($sql);  
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
         main {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .user-card {
            border: 1px solid black;
            padding: 10px;
            margin: 10px;
            width: 200px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        img {
            width: 90px;
            height: 90px;
            border-radius: 50%;
        }

        span {
            font-weight: bold;
            display: inline-block;
        }
    </style>
</head>
<body>
    <main>
        <?php
        if ($result) {
            while ($row = mysqli_fetch_assoc($result)) {
                echo 
                '<div class="user-card">' . 
                    '<img src="' .$row['avatar'] . '">' .
                    '<span>' .$row['name'] . '</span>' . $row
                    ['lastname'] . '</span>' . '</div>';
            }
        }
        ?>
</body>
</html>
