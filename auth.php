<?php
session_start();
header('Content-Type: application/json');

$conn = new mysqli("localhost", "root", "", "minesweeper_db");
$conn->set_charset("utf8mb4");

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => 'Erro de conexão']));
}

$action = $_POST['action'] ?? '';
$username = trim($_POST['username'] ?? '');
$password = $_POST['password'] ?? '';

// Validação básica
if (empty($username) || empty($password)) {
    echo json_encode(['success' => false, 'message' => 'Preencha todos os campos']);
    exit;
}

if (strlen($username) < 3 || strlen($username) > 50) {
    echo json_encode(['success' => false, 'message' => 'Nick deve ter entre 3 e 50 caracteres']);
    exit;
}

if (strlen($password) < 4) {
    echo json_encode(['success' => false, 'message' => 'Senha deve ter no mínimo 4 caracteres']);
    exit;
}

// REGISTRO
if ($action === 'register') {
    // Verifica se username já existe
    $stmt = $conn->prepare("SELECT id FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Este nick já está registado! Escolha outro.']);
        exit;
    }
    
    // Cria novo utilizador
    $password_hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)");
    $stmt->bind_param("ss", $username, $password_hash);
    
    if ($stmt->execute()) {
        $user_id = $conn->insert_id;
        $_SESSION['user_id'] = $user_id;
        $_SESSION['username'] = $username;
        
        echo json_encode([
            'success' => true, 
            'message' => 'Conta criada com sucesso!',
            'username' => $username
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Erro ao criar conta']);
    }
}

// LOGIN
elseif ($action === 'login') {
    $stmt = $conn->prepare("SELECT id, username, password_hash FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        echo json_encode(['success' => false, 'message' => 'Nick não encontrado']);
        exit;
    }
    
    $user = $result->fetch_assoc();
    
    if (password_verify($password, $user['password_hash'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        
        echo json_encode([
            'success' => true,
            'message' => 'Login realizado!',
            'username' => $user['username']
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Senha incorreta']);
    }
}

else {
    echo json_encode(['success' => false, 'message' => 'Ação inválida']);
}

$conn->close();
?>