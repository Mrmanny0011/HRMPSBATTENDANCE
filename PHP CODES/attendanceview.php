<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$config = parse_ini_file(__DIR__ . "/DBconfig.ini", true);

// Create connection
$conn = mysqli_connect($config["hostname"], $config["username"], $config["password"], $config["database"]);
$conn->set_charset("utf8mb4");

// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

// Get filter value from URL (sanitize it)
$date = isset($_GET['date']) ? mysqli_real_escape_string($conn, $_GET['date']) : null;

if ($date) {
    $sql = "SELECT * FROM attendanceview WHERE DatePSB = '$date'";
    $result = mysqli_query($conn, $sql);
    $data = [];

    if ($result && mysqli_num_rows($result) > 0) {
    while($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
}  

 echo json_encode($data, JSON_UNESCAPED_UNICODE);


} else {
    echo json_encode([], JSON_UNESCAPED_UNICODE);
}

mysqli_close($conn);


?>

