<?php
session_start();

$allowed_origins = [
    "http://172.16.100.254",
    "http://localhost:5173"
];


if (isset($_SERVER['HTTP_ORIGIN']) && in_array($_SERVER['HTTP_ORIGIN'], $allowed_origins)) {

    header("Access-Control-Allow-Origin: ". $_SERVER['HTTP_ORIGIN']);
    header("Access-Control-Allow-Methods: GET");
    header("Access-Control-Allow-Credentials: true");
    header("Content-Type: application/json; charset=UTF-8");


}




if (isset($_SESSION['user'])) {
    echo json_encode(["loggedIn" => true, "user" => $_SESSION['user'], "session_data" => $_SESSION ]);
    // echo json_encode(["loggedIn" => true, "user" => $_SESSION['user'] ]);
} else {
    echo json_encode(["loggedIn" => false,  "session_data" => $_SESSION ]);
}


?>