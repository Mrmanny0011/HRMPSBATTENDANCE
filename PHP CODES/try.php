<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
// header("Content-Type: application/json");

$config = parse_ini_file(__DIR__ . "/DBconfig.ini", true);


$allowed_origins = $config["server"]["allowed_ips"];

foreach ($allowed_origins as $ip) {
    echo "Allowed IP: $ip<br>";
}

?>
