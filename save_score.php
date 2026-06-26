<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['user_id']) || !isset($_SESSION['username'])) {
    echo json_encode(['success' => false, 'message' => 'Não autenticado']);
    exit;
}

$conn = new mysqli("localhost", "root", "", "minesweeper_db");
$conn->set_charset("utf8mb4");

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'Erro de conexão']));
}

$user_id = $_SESSION['user_id'];
$tempo = intval($_POST['tempo'] ?? 0);
$dificuldade = $_POST['dificuldade'] ?? 'facil';

if ($tempo <= 0) {
    echo json_encode(['success' => false, 'message' => 'Tempo inválido']);
    exit;
}

if (!in_array($dificuldade, ['facil', 'medio', 'dificil'])) {
    echo json_encode(['success' => false, 'message' => 'Dificuldade inválida']);
    exit;
}

$tabela = "rank_" . $dificuldade;

$stmt = $conn->prepare("SELECT tempo FROM $tabela WHERE user_id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $tempo_antigo = $row['tempo'];
    
    if ($tempo < $tempo_antigo) {
        $stmt = $conn->prepare("UPDATE $tabela SET tempo = ? WHERE user_id = ?");
        $stmt->bind_param("ii", $tempo, $user_id);
        $stmt->execute();
        echo json_encode([
            'success' => true,
            'message' => 'Novo recorde! Tempo atualizado!',
            'improved' => true,
            'tempo' => $tempo
        ]);
    } else {
        echo json_encode([
            'success' => true,
            'message' => 'Tempo salvo, mas não é seu melhor recorde.',
            'improved' => false,
            'tempo' => $tempo,
            'best_time' => $tempo_antigo
        ]);
    }
} else {
    $stmt = $conn->prepare("INSERT INTO $tabela (user_id, tempo) VALUES (?, ?)");
    $stmt->bind_param("ii", $user_id, $tempo);
    $stmt->execute();
    echo json_encode([
        'success' => true,
        'message' => 'Primeiro tempo registado!',
        'improved' => true,
        'tempo' => $tempo
    ]);
}

$conn->close();
?>