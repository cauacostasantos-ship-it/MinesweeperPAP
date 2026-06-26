<?php
$conn = new mysqli("localhost", "root", "", "minesweeper_db");
$conn->set_charset("utf8");

$dificuldades = ['facil' => 'Fácil', 'medio' => 'Médio', 'dificil' => 'Difícil'];
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: sans-serif; background: #f4f4f4; text-align: center; }
        .ranks { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; }
        table { background: white; border-collapse: collapse; min-width: 200px; border: 2px solid #333; }
        th { background: #000080; color: white; padding: 10px; }
        td { border: 1px solid #ddd; padding: 8px; }
    </style>
</head>
<body>
    <h1>🏆 Melhores Tempos</h1>
    <div class="ranks">
        <?php foreach ($dificuldades as $slug => $label): ?>
            <div>
                <h3><?php echo $label; ?></h3>
                <table>
                    <tr><th>Nome</th><th>Tempo</th></tr>
                    <?php 
                    $res = $conn->query("SELECT nome, tempo FROM rank_$slug ORDER BY tempo ASC LIMIT 10");
                    while($row = $res->fetch_assoc()) echo "<tr><td>{$row['nome']}</td><td>{$row['tempo']}s</td></tr>";
                    ?>
                </table>
            </div>
        <?php endforeach; ?>
    </div>
    <br><a href="index.html">Jogar de novo</a>
</body>
</html>