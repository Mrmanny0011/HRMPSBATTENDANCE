<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
// header("Content-Type: application/json");

$config = parse_ini_file(__DIR__ . "/DBconfig.ini", true);

// Create connection
$conn = mysqli_connect($config["hostname"], $config["username"], $config["password"], $config["database"]);
$conn->set_charset("utf8mb4");
// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$sql = "SELECT PanelUser FROM `tablepanel` where PanelStatus = 1";
$result = mysqli_query($conn, $sql);
$data = [];
if (mysqli_num_rows($result) > 0) {
    // output data of each row
    while($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    //     echo "ID: " . $row["ID"]. " - Name: " . $row["UserName"]. " " . "<br>";
    
    // $sumdata =  "ID: " . $row["ID"] . ", " ." Name: " . $row["UserName"] . " ";
    // // echo $sumdata;
    }
    // $jsonData = json_encode($data);
    // $jsonData = json_encode($data, JSON_UNESCAPED_UNICODE);
    
//    echo $jsonData;
      echo json_encode(["success" => true, "data" => $data], JSON_UNESCAPED_UNICODE);  
 }

 else {
    echo "0 results";
}

mysqli_close($conn);

?>
