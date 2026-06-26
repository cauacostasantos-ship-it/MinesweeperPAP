<?php
$conn = new mysqli("localhost", "root", "", "minesweeper_db");
$conn->set_charset("utf8mb4");

$diff = $_GET['diff'] ?? 'facil';
$tabela = "rank_" . $diff;

$sql = "SELECT u.username, MIN(r.tempo) as tempo 
        FROM $tabela r 
        INNER JOIN users u ON r.user_id = u.id 
        GROUP BY r.user_id, u.username
        ORDER BY tempo ASC 
        LIMIT 10";

$res = $conn->query($sql);

echo "<table><tr><th>#</th><th>Nick</th><th>Tempo</th></tr>";
$pos = 1;

if ($res && $res->num_rows > 0) {
    while($row = $res->fetch_assoc()) {
        $username = htmlspecialchars($row['username']);
        $tempo = $row['tempo'];
        echo "<tr><td>{$pos}º</td><td>{$username}</td><td>{$tempo}s</td></tr>";
        $pos++;
    }
} else {
    echo "<tr><td colspan='3' style='text-align:center; padding:20px;'>Sem rankings ainda</td></tr>";
}

echo "</table>";
$conn->close();
?>