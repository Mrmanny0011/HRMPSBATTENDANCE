<?php
session_start();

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
$conn = new mysqli($config["hostname"], $config["username"], $config["password"], $config["database"]);

// Check connection
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'Database connection failed.']));
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['inputValue']) || !isset($data['password'])) {
    echo json_encode(['success' => false, 'message' => 'User and Password are required.']);
    exit();
}

function console_log($data) {
    $output = json_encode($data); // Convert the PHP variable to a JSON string
    echo "<script>console.log($output);</script>";
}

$user = $conn->real_escape_string($data['inputValue']);
// $password = md5($data['password']); // Hash the password
$password = $data['password'];


$query = "SELECT * FROM tablepanel WHERE BINARY PanelUser = '$user' AND BINARY PanelPassword = '$password' AND PanelStatus = 1 LIMIT 1";
$result = $conn->query($query);

if ($result->num_rows > 0) {
    $_SESSION['user'] = $user;  
    echo json_encode(['success' => true, 'message' => 'Login successful.',  "session_data" => $_SESSION ]);

} else {
    echo json_encode(['success' => false, 'message' => 'Username or Password is incorrect.']);
}

$conn->close();

?>



