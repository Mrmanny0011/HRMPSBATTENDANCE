<?php
$allowed_origins = [
    "http://172.16.100.254",
    "http://localhost:5173"
];


if (isset($_SERVER['HTTP_ORIGIN']) && in_array($_SERVER['HTTP_ORIGIN'], $allowed_origins)) {

header('Content-Type: application/json');
header("Access-Control-Allow-Origin: ". $_SERVER['HTTP_ORIGIN']);
header("Access-Control-Allow-Credentials: true");
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Headers: Content-Type');

}
$config = parse_ini_file(__DIR__ . "/DBconfig.ini", true);

// Create connection
$conn = mysqli_connect($config["hostname"], $config["username"], $config["password"], $config["database"]);
$conn->set_charset("utf8mb4");

// Check connection
if ($conn->connect_error) {
    echo json_encode(["status" => "error", "message" => "DB connection failed"]);
    exit;
}

// Get data from POST
$id = isset($_POST['id']) ? intval($_POST['id']) : 0;
$isPresent = isset($_POST['isPresent']) ? intval($_POST['isPresent']) : 0;

if ($id <= 0) {
    echo json_encode(["status" => "error", "message" => "Invalid ID"]);
    exit;
}

// Update attendance record
$sql = "UPDATE tableapplication SET IsPresent = ? WHERE ControlNum = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $isPresent, $id);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Attendance updated", "id" => $id, "isPresent" => $isPresent]);
} else {
    echo json_encode(["status" => "error", "message" => "Update failed"]);
}

$stmt->close();
$conn->close();

?>

