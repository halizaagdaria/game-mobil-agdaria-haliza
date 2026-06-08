const gameArea = document.querySelector(".gameArea");
const scoreEl = document.querySelector(".score");
const levelEl = document.querySelector(".level");
const startScreen = document.getElementById("startScreen");

let player = {
    speed:6,
    score:0,
    start:false
};

let keys = {
    ArrowLeft:false,
    ArrowRight:false
};

document.addEventListener("keydown", e=>{
    if(keys.hasOwnProperty(e.key)){
        keys[e.key]=true;
    }
});

document.addEventListener("keyup", e=>{
    if(keys.hasOwnProperty(e.key)){
        keys[e.key]=false;
    }
});

function startGame(){

    document
    .querySelectorAll(".line,.enemy,.car")
    .forEach(el=>el.remove());

    player.score = 0;
    player.speed = 6;
    player.start = true;

    startScreen.style.display = "none";

    const car = document.createElement("div");
    car.classList.add("car");
    car.id = "playerCar";
    car.x = 180;

    gameArea.appendChild(car);

    for(let i=0;i<8;i++){

        const line = document.createElement("div");
        line.classList.add("line");

        line.y = i * 100;
        line.style.top = line.y + "px";

        gameArea.appendChild(line);
    }

    for(let i=0;i<4;i++){

        const enemy = document.createElement("div");
        enemy.classList.add("enemy");

        enemy.y = (i+1) * -250;

        enemy.style.left =
        Math.floor(Math.random()*340)+"px";

        enemy.style.top =
        enemy.y + "px";

        gameArea.appendChild(enemy);
    }

    requestAnimationFrame(gamePlay);
}

function moveLines(){

    document.querySelectorAll(".line")
    .forEach(line=>{

        line.y += player.speed;

        if(line.y >= 700){
            line.y = -100;
        }

        line.style.top = line.y + "px";
    });
}

function collide(a,b){

    const ar = a.getBoundingClientRect();
    const br = b.getBoundingClientRect();

    return !(
        ar.bottom < br.top ||
        ar.top > br.bottom ||
        ar.right < br.left ||
        ar.left > br.right
    );
}

function moveEnemy(car){

    document.querySelectorAll(".enemy")
    .forEach(enemy=>{

        if(collide(car,enemy)){
            endGame();
        }

        enemy.y += player.speed + 2;

        if(enemy.y > 700){

            enemy.y = -250;

            enemy.style.left =
            Math.floor(Math.random()*340)+"px";

            player.score++;

            if(player.score % 10 === 0){
                player.speed++;
            }
        }

        enemy.style.top = enemy.y + "px";
    });
}

function gamePlay(){

    if(!player.start) return;

    const car = document.getElementById("playerCar");

    moveLines();
    moveEnemy(car);

    if(keys.ArrowLeft && car.x > 25){
        car.x -= 8;
    }

    if(keys.ArrowRight && car.x < 335){
        car.x += 8;
    }

    car.style.left = car.x + "px";

    scoreEl.textContent =
    "Score: " + player.score;

    levelEl.textContent =
    "Level: " + (Math.floor(player.score/10)+1);

    requestAnimationFrame(gamePlay);
}
for(let i=0;i<60;i++){

    const building = new THREE.Mesh(
        new THREE.BoxGeometry(
            4,
            5 + Math.random()*20,
            4
        ),
        new THREE.MeshStandardMaterial({
            color:0x475569
        })
    );

    building.position.set(
        -25 - Math.random()*20,
        building.geometry.parameters.height/2,
        -150 + Math.random()*300
    );

    scene.add(building);
}

for(let i=0;i<60;i++){

    const building = new THREE.Mesh(
        new THREE.BoxGeometry(
            4,
            5 + Math.random()*20,
            4
        ),
        new THREE.MeshStandardMaterial({
            color:0x475569
        })
    );

    building.position.set(
        25 + Math.random()*20,
        building.geometry.parameters.height/2,
        -150 + Math.random()*300
    );

    scene.add(building);
}

function endGame(){

    player.start = false;

    gameArea.classList.add("shake");

    setTimeout(()=>{
        gameArea.classList.remove("shake");
    },300);

    startScreen.innerHTML = `
        <h1>💥 GAME OVER</h1>
        <h2>Score: ${player.score}</h2>
        <button onclick="startGame()">
            MAIN LAGI
        </button>
    `;

    startScreen.style.display = "flex";
}