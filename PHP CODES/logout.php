<?php
session_start();
session_unset();
session_destroy();


$allowed_origins = [
    "http://172.16.100.254",
    "http://localhost:5173"
];

if (isset($_SERVER['HTTP_ORIGIN']) && in_array($_SERVER['HTTP_ORIGIN'], $allowed_origins)) {
header("Access-Control-Allow-Origin: ". $_SERVER['HTTP_ORIGIN']);
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=UTF-8");

}


echo json_encode(["success" => true, "message" => "Logged out successfully."]);

?>