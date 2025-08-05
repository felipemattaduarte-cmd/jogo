const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player = {
    x: canvas.width / 2,
    y: canvas.height - 100,
    width: 50,
    height: 50,
    speed: 5,
    color: "green",
    dx: 0,
    dy: 0
};

let bullets = [];
let keys = {};

document.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

function movePlayer() {
    if (keys["ArrowUp"] || keys["w"]) {
        player.dy = -player.speed;
    } else if (keys["ArrowDown"] || keys["s"]) {
        player.dy = player.speed;
    } else {
        player.dy = 0;
    }

    if (keys["ArrowLeft"] || keys["a"]) {
        player.dx = -player.speed;
    } else if (keys["ArrowRight"] || keys["d"]) {
        player.dx = player.speed;
    } else {
        player.dx = 0;
    }

    player.x += player.dx;
    player.y += player.dy;

    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    if (player.y < 0) player.y = 0;
    if (player.y + player.height > canvas.height) player.y = canvas.height - player.height;
}

function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function shootBullet() {
    if (keys[" "]) { // Espaço para atirar
        const bullet = {
            x: player.x + player.width / 2,
            y: player.y,
            width: 5,
            height: 10,
            speed: 7,
            color: "red"
        };
        bullets.push(bullet);
    }
}

function moveBullets() {
    for (let i = 0; i < bullets.length; i++) {
        bullets[i].y -= bullets[i].speed;
        if (bullets[i].y < 0) {
            bullets.splice(i, 1);
            i--;
        }
    }
}

function drawBullets() {
    for (let i = 0; i < bullets.length; i++) {
        ctx.fillStyle = bullets[i].color;
        ctx.fillRect(bullets[i].x, bullets[i].y, bullets[i].width, bullets[i].height);
    }
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    movePlayer();
    shootBullet();
    moveBullets();
    
    drawPlayer();
    drawBullets();

    requestAnimationFrame(gameLoop);
}

gameLoop();
