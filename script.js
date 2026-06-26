let board = [];
let rows, cols, mines;
let timerInterval, seconds = 0;
let gameOver = false, firstClick = true, isSaving = false;
let playerName = "", difficulty = "", flagsUsed = 0;

function switchAuthTab(tab) {
    const loginTab = document.getElementById('tab-login');
    const registerTab = document.getElementById('tab-register');
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');
    const message = document.getElementById('auth-message');
    
    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.style.display = 'flex';
        registerForm.style.display = 'none';
    } else {
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'flex';
    }
    
    message.innerText = '';
}

function handleLogin() {
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    const message = document.getElementById('auth-message');
    
    if (!username || !password) {
        message.innerText = '⚠️ Preencha todos os campos';
        message.style.color = '#ff6b6b';
        return;
    }
    
    message.innerText = '⏳ Entrando...';
    message.style.color = '#51cf66';
    
    const formData = new FormData();
    formData.append('action', 'login');
    formData.append('username', username);
    formData.append('password', password);
    
    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            playerName = data.username;
            message.innerText = '✅ ' + data.message;
            message.style.color = '#51cf66';
            setTimeout(() => showDifficultyScreen(), 500);
        } else {
            message.innerText = '❌ ' + data.message;
            message.style.color = '#ff6b6b';
        }
    })
    .catch(error => {
        message.innerText = '❌ Erro de conexão';
        message.style.color = '#ff6b6b';
    });
}

function handleRegister() {
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const password2 = document.getElementById('register-password2').value;
    const message = document.getElementById('auth-message');
    
    if (!username || !password || !password2) {
        message.innerText = '⚠️ Preencha todos os campos';
        message.style.color = '#ff6b6b';
        return;
    }
    
    if (password !== password2) {
        message.innerText = '⚠️ As senhas não coincidem';
        message.style.color = '#ff6b6b';
        return;
    }
    
    message.innerText = '⏳ Criando conta...';
    message.style.color = '#51cf66';
    
    const formData = new FormData();
    formData.append('action', 'register');
    formData.append('username', username);
    formData.append('password', password);
    
    fetch('auth.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            playerName = data.username;
            message.innerText = '✅ ' + data.message;
            message.style.color = '#51cf66';
            setTimeout(() => showDifficultyScreen(), 1000);
        } else {
            message.innerText = '❌ ' + data.message;
            message.style.color = '#ff6b6b';
        }
    })
    .catch(error => {
        message.innerText = '❌ Erro de conexão';
        message.style.color = '#ff6b6b';
    });
}

function handleLogout() {
    fetch('logout.php')
    .then(() => location.reload())
    .catch(() => location.reload());
}

function showDifficultyScreen() {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('difficulty-screen').style.display = 'flex';
    document.getElementById('welcome-username').innerText = playerName;
    document.body.className = 'facil-bg';
}

function backToMenu() {
    document.getElementById('game-arena').style.display = 'none';
    document.getElementById('difficulty-screen').style.display = 'flex';
    clearInterval(timerInterval);
}

function createBackground() {
    const bg = document.getElementById('bg-icons');
    if (!bg) return;
    
    const icons = ['💣', '🚩'];
    for (let i = 0; i < 25; i++) {
        const span = document.createElement('span');
        span.classList.add('floating-icon');
        span.innerText = icons[Math.floor(Math.random() * icons.length)];
        span.style.left = Math.random() * 100 + "vw";
        span.style.animationDuration = (Math.random() * 5 + 5) + "s";
        span.style.animationDelay = Math.random() * 5 + "s";
        bg.appendChild(span);
    }
}

function startGame() {
    difficulty = document.getElementById('difficulty-select').value;
    
    document.getElementById('difficulty-screen').style.display = 'none';
    document.getElementById('game-arena').style.display = 'flex';
    document.body.className = difficulty + "-bg";
    document.getElementById('display-name').innerText = playerName;
    
    if (difficulty === 'facil') { rows = 9; cols = 9; mines = 10; }
    else if (difficulty === 'medio') { rows = 16; cols = 16; mines = 40; }
    else { rows = 16; cols = 30; mines = 99; }
    
    let cellSize;
    if (difficulty === 'facil') cellSize = '35px';
    else if (difficulty === 'medio') cellSize = '28px';
    else cellSize = '30px';
    
    loadRanking();
    initBoard(cellSize);
}

function initBoard(cellSize) {
    const grid = document.getElementById('game-board');
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${cols}, ${cellSize})`;
    
    board = [];
    seconds = 0;
    gameOver = false;
    firstClick = true;
    isSaving = false;
    flagsUsed = 0;
    
    clearInterval(timerInterval);
    document.getElementById('timer').innerText = "00:00";
    updateFlagCounter();
    
    for (let r = 0; r < rows; r++) {
        board[r] = [];
        for (let c = 0; c < cols; c++) {
            const el = document.createElement('div');
            el.classList.add('cell');
            el.style.width = cellSize;
            el.style.height = cellSize;
            el.onclick = () => handleCellClick(r, c);
            el.oncontextmenu = (e) => { e.preventDefault(); toggleFlag(r, c); };
            grid.appendChild(el);
            board[r][c] = { isMine: false, revealed: false, flagged: false, element: el };
        }
    }
}

function updateTimerDisplay() {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    document.getElementById('timer').innerText = `${m}:${s}`;
}

function updateFlagCounter() {
    document.getElementById('mines-count').innerText = mines - flagsUsed;
}

function toggleFlag(r, c) {
    if (gameOver || board[r][c].revealed) return;
    const cell = board[r][c];
    
    if (!cell.flagged) {
        if (flagsUsed < mines) {
            cell.flagged = true;
            cell.element.innerText = "🚩";
            flagsUsed++;
        }
    } else {
        cell.flagged = false;
        cell.element.innerText = "";
        flagsUsed--;
    }
    updateFlagCounter();
}

function handleCellClick(r, c) {
    if (gameOver || board[r][c].flagged || board[r][c].revealed) return;
    
    if (firstClick) {
        generateMines(r, c);
        timerInterval = setInterval(() => { 
            seconds++; 
            updateTimerDisplay(); 
        }, 1000);
        firstClick = false;
    }
    
    revealCell(r, c);
}

function generateMines(safeR, safeC) {
    let planted = 0;
    while (planted < mines) {
        const r = Math.floor(Math.random() * rows);
        const c = Math.floor(Math.random() * cols);
        if (!board[r][c].isMine && (Math.abs(r - safeR) > 1 || Math.abs(c - safeC) > 1)) {
            board[r][c].isMine = true;
            planted++;
        }
    }
}

function revealCell(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (board[r][c].revealed || board[r][c].flagged) return;
    
    const cell = board[r][c];
    cell.revealed = true;
    cell.element.classList.add('revealed');
    
    if (cell.isMine) {
        cell.element.classList.add('mine-hit');
        cell.element.innerText = "💣";
        endGame(false);
        return;
    }
    
    let mCount = 0;
    for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
            if (board[r+i] && board[r+i][c+j] && board[r+i][c+j].isMine) {
                mCount++;
            }
        }
    }
    
    if (mCount > 0) {
        cell.element.innerText = mCount;
        const colors = ["", "#2980b9", "#27ae60", "#e74c3c", "#8e44ad", "#d35400", "#16a085", "#2c3e50", "#7f8c8d"];
        cell.element.style.color = colors[mCount];
    } else {
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                revealCell(r+i, c+j);
            }
        }
    }
    
    checkWin();
}

function checkWin() {
    let allRevealed = true;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (!board[r][c].isMine && !board[r][c].revealed) {
                allRevealed = false;
                break;
            }
        }
        if (!allRevealed) break;
    }
    
    if (allRevealed && !isSaving) {
        gameOver = true;
        clearInterval(timerInterval);
        isSaving = true;
        
        if (typeof confetti === 'function') {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
        
        salvarNoBanco();
        document.getElementById('btn-restart').style.display = 'block';
    }
}

function endGame(won) {
    gameOver = true;
    clearInterval(timerInterval);
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c].isMine) {
                board[r][c].element.innerText = "💣";
                if (!won && !board[r][c].element.classList.contains('mine-hit')) {
                    board[r][c].element.style.opacity = "0.6";
                }
            }
        }
    }
}

function loadRanking() {
    fetch(`get_ranking.php?diff=${difficulty}`)
    .then(r => r.text())
    .then(html => {
        const container = document.getElementById('ranking-table-container');
        if (container) container.innerHTML = html;
    })
    .catch(err => console.log("Erro ao carregar ranking"));
}

function salvarNoBanco() {
    const formData = new FormData();
    formData.append('tempo', seconds);
    formData.append('dificuldade', difficulty);
    
    fetch('save_score.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            loadRanking();
        }
    })
    .catch(error => console.error('Erro ao salvar score:', error));
}

window.addEventListener('DOMContentLoaded', () => {
    createBackground();
    
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('register-username').value = '';
    document.getElementById('register-password').value = '';
    document.getElementById('register-password2').value = '';
});

function changeDifficultyBackground() {
    const difficulty = document.getElementById('difficulty-select').value;
    document.body.className = difficulty + '-bg';
}

function restartGame() {
    let cellSize;
    if (difficulty === 'facil') cellSize = '35px';
    else if (difficulty === 'medio') cellSize = '28px';
    else cellSize = '30px';
    initBoard(cellSize);
}
