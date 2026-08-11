let mario = document.querySelector(".mario");
let obstacle = document.querySelector(".obstacle");
let gameOverBox = document.querySelector(".game-over");
let button = document.querySelector("button");
let scoreText = document.querySelector(".score");

let marioX = 50;
let marioY = 0;

let obstacleX = 800;
let isJumping = false;
let gameRunning = true;

let score = 900;

document.addEventListener("keydown", function (e) {

  if (gameRunning === false) {
    return;
  }




  if (e.key === "d" || e.key === "ArrowRight") {

    marioX = marioX + 10;

    if (marioX > 750) {
      marioX = 750;
    }

    mario.style.left = marioX + "px";
  }




  if (e.key === "a" || e.key === "ArrowLeft") {

    marioX = marioX - 10;

    if (marioX < 0) {
      marioX = 0;
    }

    mario.style.left = marioX + "px";
  }


  // JUMP

  if (
    e.key === " " ||
    e.key === "w" ||
    e.key === "ArrowUp"
  ) {

    jump();

  }

});



function playJumpSound() {
  let ctx = new AudioContext();
  let osc = ctx.createOscillator();
  let gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = "square";
  osc.frequency.setValueAtTime(520, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1);
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.2);
}

function jump() {

  if (isJumping === true) {
    return;
  }

  isJumping = true;
  playJumpSound();


  let jumpUp = setInterval(function () {

    marioY = marioY + 10;

    mario.style.bottom = marioY + "px";


    if (marioY >= 130) {

      clearInterval(jumpUp);


      let jumpDown = setInterval(function () {

        marioY = marioY - 10;

        mario.style.bottom = marioY + "px";


        if (marioY <= 0) {

          marioY = 0;

          mario.style.bottom = "0px";

          clearInterval(jumpDown);

          isJumping = false;

        }

      }, 20);

    }

  }, 30);

}


// let gameLoop = setInterval(function () {
//     if(gameRunning === false){
//       return;
//     }
//   obstacleX = obstacleX - 5;
//   obstacle.style.left = obstacleX + "px";

//     if(obstacleX < -40){
//       obstacleX = 800;
//       score++;
//     }
//     score.innerHTML = "score:" + score;
// }, 20);



function gameOver() {

  gameRunning =false;
  totalScore = score;
  scoreText.innerHTML = "Score: " + totalScore;

  console.log("Game Over");
  gameOverBox.style.display = "flex";


}




button.addEventListener("click", function () {

  marioX = 50;
  marioY = 0;
  obstacleX = 800;
  score = 0;
  mario.style.left = "50px";
  mario.style.bottom = "0px";

  obstacle.style.left = "800px";

  scoreText.innerHTML = "Score: 0";

  gameOverBox.style.display = "none";

  gameRunning = true;

});
- [ ] 


let gameLoop = setInterval(function () {
  if (gameRunning === false) {
    return;
  }
  
  obstacleX = obstacleX - 5;
  obstacle.style.left = obstacleX + "px";

  if (obstacleX < -40) {
    obstacleX = 800;
    score++;
  }

  
  scoreText.innerHTML = "Score: " + score;

  // Collision detection inside loop
  let marioBox = mario.getBoundingClientRect();
  let obstacleBox = obstacle.getBoundingClientRect();

  if (
    marioBox.right >= obstacleBox.left &&
    marioBox.left <= obstacleBox.right &&
    marioBox.bottom >= obstacleBox.top &&
    marioBox.top <= obstacleBox.bottom
  ) {
    gameOver();
  }
}, 10);
let marioBox=mario.getBoundingClientRect();
let obstacleBox=obstacle.getBoundingClientRect();

if(marioBox.right>obstacleBox.left && marioBox.left<obstacleBox.right && marioBox.bottom>obstacleBox.top && marioBox.top<obstacleBox.bottom){
  gameOver();
}