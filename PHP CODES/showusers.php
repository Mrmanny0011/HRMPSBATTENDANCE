<?php

$config = parse_ini_file(__DIR__ . "/DBconfig.ini", true);

// Create connection
$conn = mysqli_connect($config["hostname"], $config["username"], $config["password"], $config["database"]);
// Check connection
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$sql = "SELECT * from tableusers";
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
    $jsonData = json_encode($data);
    header('Content-Type: application/json');
     echo $jsonData;  
 }

 else {
    echo "0 results";
}

mysqli_close($conn);

?>
