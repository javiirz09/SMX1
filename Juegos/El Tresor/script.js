// Elements del DOM
const gameContainer = document.getElementById('gameContainer');
const player = document.getElementById('player');
const treasure = document.getElementById('treasure');
const gameOverScreen = document.getElementById('gameOverScreen');
const victoryText = document.getElementById('victoryText');
const distanceDisplay = document.getElementById('distance');
const messageDisplay = document.getElementById('message');
const restartBtn = document.getElementById('restartBtn');

// Constants del joc
const CONTAINER_WIDTH = gameContainer.offsetWidth;
const CONTAINER_HEIGHT = gameContainer.offsetHeight;
const PLAYER_SIZE = 40;
const TREASURE_SIZE = 40;<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Fruit Catcher</title>
  <style>
    body { margin: 0; background: #f1f1f1; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: Arial; }
    canvas { background: #d0f0ff; border: 4px solid #333; }
  </style>
</head>
<body>
  <canvas id="game" width="600" height="500"></canvas>

  <script>
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");

    const W = canvas.width;
    const H = canvas.height;

    // Cesta del jugador
    const basket = {
      x: W/2 - 40,
      y: H - 60,
      width: 80,
      height: 40,
      speed: 6
    };

    // Frutas
    const fruits = [];
    const fruitSize = 25;

    let missed = 0;
    let gameOver = false;

    const keys = { ArrowLeft:false, ArrowRight:false };
    window.addEventListener('keydown', e => { if (e.code in keys) keys[e.code] = true; });
    window.addEventListener('keyup', e => { if (e.code in keys) keys[e.code] = false; });

    function spawnFruit() {
      fruits.push({
        x: Math.random()*(W - fruitSize),
        y: -fruitSize,
        speed: 2 + Math.random()*3
      });
    }

    function update() {
      if (gameOver) return;

      // movimiento cesta
      if (keys.ArrowLeft) basket.x -= basket.speed;
      if (keys.ArrowRight) basket.x += basket.speed;

      // límites
      if (basket.x < 0) basket.x = 0;
      if (basket.x + basket.width > W) basket.x = W - basket.width;

      // actualizar frutas
      for (let f of fruits) {
        f.y += f.speed;

        // colisión con cesta
        if (
          f.y + fruitSize >= basket.y &&
          f.x + fruitSize >= basket.x &&
          f.x <= basket.x + basket.width
        ) {
          fruits.splice(fruits.indexOf(f), 1);
        }

        // fruta perdida
        if (f.y > H) {
          fruits.splice(fruits.indexOf(f), 1);
          missed++;
          if (missed >= 10) gameOver = true;
        }
      }

      // generar frutas periódicamente
      if (Math.random() < 0.03) spawnFruit();
    }

    function drawBasket() {
      ctx.fillStyle = "#8B4513";
      ctx.fillRect(basket.x, basket.y, basket.width, basket.height);

      // líneas de cesta
      ctx.strokeStyle = "#5a2f0a";
      for (let i=0; i<5; i++) {
        ctx.beginPath();
        ctx.moveTo(basket.x + i*20, basket.y);
        ctx.lineTo(basket.x + i*20, basket.y + basket.height);
        ctx.stroke();
      }
    }

    function drawFruit(f) {
      ctx.beginPath();
      ctx.arc(f.x + fruitSize/2, f.y + fruitSize/2, fruitSize/2, 0, Math.PI*2);
      ctx.fillStyle = "#ff4444";
      ctx.fill();
      ctx.strokeStyle = "#aa0000";
      ctx.stroke();
    }

    function draw() {
      ctx.clearRect(0,0,W,H);

      // frutas
      for (let f of fruits) drawFruit(f);

      // cesta
      drawBasket();

      // texto
      ctx.fillStyle = "#000";
      ctx.font = "20px Arial";
      ctx.fillText("Perdidas: " + missed + "/10", 10, 25);

      if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.5)";
        ctx.fillRect(0,0,W,H);
        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER", W/2 - 120, H/2);
      }
    }

    function loop() {
      update();
      draw();
      requestAnimationFrame(loop);
    }

    loop();
  </script>
</body>
</html>
const MOVE_SPEED = 15;

// Estat del joc
let gameRunning = true;
let moveCount = 0;
let playerX = CONTAINER_WIDTH / 2 - PLAYER_SIZE / 2;
let playerY = CONTAINER_HEIGHT / 2 - PLAYER_SIZE / 2;
let treasureX = 0;
let treasureY = 0;

// Controls
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

// Event listeners per als controls
document.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || 
        e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        keys[e.code] = true;
        e.preventDefault();
    }
});

document.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowUp' || e.code === 'ArrowDown' || 
        e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        keys[e.code] = false;
        e.preventDefault();
    }
});

restartBtn.addEventListener('click', restartGame);

// Funció per generar posició aleatòria del tresor
function generateTreasurePosition() {
    treasureX = Math.random() * (CONTAINER_WIDTH - TREASURE_SIZE);
    treasureY = Math.random() * (CONTAINER_HEIGHT - TREASURE_SIZE);
    updateTreasureDisplay();
}

// Funció per actualitzar la posició del jugador en pantalla
function updatePlayerDisplay() {
    player.style.left = playerX + 'px';
    player.style.top = playerY + 'px';
}

// Funció per actualitzar la posició del tresor en pantalla
function updateTreasureDisplay() {
    treasure.style.left = treasureX + 'px';
    treasure.style.top = treasureY + 'px';
}

// Funció per calcular la distància entre el jugador i el tresor
function calculateDistance() {
    const playerCenterX = playerX + PLAYER_SIZE / 2;
    const playerCenterY = playerY + PLAYER_SIZE / 2;
    const treasureCenterX = treasureX + TREASURE_SIZE / 2;
    const treasureCenterY = treasureY + TREASURE_SIZE / 2;
    
    const dx = playerCenterX - treasureCenterX;
    const dy = playerCenterY - treasureCenterY;
    
    return Math.sqrt(dx * dx + dy * dy);
}

// Funció per comprovar col·lisió
function checkCollision() {
    return playerX < treasureX + TREASURE_SIZE &&
           playerX + PLAYER_SIZE > treasureX &&
           playerY < treasureY + TREASURE_SIZE &&
           playerY + PLAYER_SIZE > treasureY;
}

// Funció per actualitzar la distància en la pantalla
function updateDistance() {
    const distance = Math.round(calculateDistance());
    distanceDisplay.textContent = distance;
    
    // Canviar el color segons la proximitat
    if (distance < 50) {
        messageDisplay.textContent = '🔥 ¡Molt prop! 🔥';
        messageDisplay.style.color = '#ff0000';
    } else if (distance < 100) {
        messageDisplay.textContent = '🌡️ Calent... 🌡️';
        messageDisplay.style.color = '#ffaa00';
    } else if (distance < 200) {
        messageDisplay.textContent = '❄️ Tibio... ❄️';
        messageDisplay.style.color = '#ffff00';
    } else {
        messageDisplay.textContent = '🥶 Molt fred... 🥶';
        messageDisplay.style.color = '#00ccff';
    }
}

// Funció per moure el jugador
function movePlayer() {
    if (keys.ArrowUp && playerY > 0) {
        playerY -= MOVE_SPEED;
    }
    if (keys.ArrowDown && playerY < CONTAINER_HEIGHT - PLAYER_SIZE) {
        playerY += MOVE_SPEED;
    }
    if (keys.ArrowLeft && playerX > 0) {
        playerX -= MOVE_SPEED;
    }
    if (keys.ArrowRight && playerX < CONTAINER_WIDTH - PLAYER_SIZE) {
        playerX += MOVE_SPEED;
    }
}

// Funció per acabar el joc
function endGame() {
    gameRunning = false;
    victoryText.textContent = `¡Has trobat el tresor en ${moveCount} moviments!`;
    gameOverScreen.classList.add('show');
}

// Funció per reiniciar el joc
function restartGame() {
    gameRunning = true;
    moveCount = 0;
    playerX = CONTAINER_WIDTH / 2 - PLAYER_SIZE / 2;
    playerY = CONTAINER_HEIGHT / 2 - PLAYER_SIZE / 2;
    gameOverScreen.classList.remove('show');
    generateTreasurePosition();
    updatePlayerDisplay();
    updateDistance();
    gameLoop();
}

// Loop principal del joc
function gameLoop() {
    if (!gameRunning) return;

    // Moure el jugador
    let oldX = playerX;
    let oldY = playerY;
    movePlayer();
    
    // Comptar moviments
    if (playerX !== oldX || playerY !== oldY) {
        moveCount++;
    }

    // Actualitzar la pantalla
    updatePlayerDisplay();
    updateDistance();

    // Comprovar col·lisió amb el tresor
    if (checkCollision()) {
        endGame();
        return;
    }

    // Continuar el loop
    requestAnimationFrame(gameLoop);
}

// Inicialitzar el joc
generateTreasurePosition();
updatePlayerDisplay();
updateDistance();
gameLoop();
