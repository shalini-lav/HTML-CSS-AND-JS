const game = document.getElementById("gameBoard");
const content = game.getContext('2d');
const scoretext = document.getElementById('scoreVal')

let width = game.width;
let height = game.height;
const unit = 25;

let foodx;
let foody;
let score = 0;

window.addEventListener('keydown',keypress)


let active = true;
let started = false;

let snake = [
    {x:unit*3,y:0},
    {x:unit*2,y:0},
    {x:unit,y:0},
    {x:0,y:0}

];

let xvel = 25;
let yvel = 0;


startgame();

function startgame(){
    content.fillStyle = "#1ea098ff";
    content.fillRect(0,0,width,height);

    createFood();
    displayFood();
    drawSnake();
    
}

function createFood(){
    foodx = Math.floor((Math.random() * width) / unit) * unit;
    foody = Math.floor((Math.random() * height) / unit) * unit;


}

function displayFood(){
    content.fillStyle = "red";
    content.fillRect(foodx,foody,unit,unit);

}

function drawSnake(){
    content.fillStyle="darkgreen";
    content.strokeStyle = "blue";
    snake.forEach((snakePart) =>{
        content.fillRect(snakePart.x, snakePart.y, unit, unit);
        content.strokeRect(snakePart.x, snakePart.y, unit, unit);

    })
}

function movesnake(){
    const head = {x:snake[0].x+xvel,
                  y:snake[0].y+yvel}
    
    snake.unshift(head);
    if(snake[0].x === foodx && snake[0].y ===foody){
        score +=1;
        scoretext.textContent = score;
        createFood();
    }
    else{
        snake.pop();
    }
    
}

function nexttrip(){
    if (active) {
      setTimeout(() => {
        clearBoard();
        displayFood();
        movesnake();
        drawSnake();
        gameover();
        nexttrip();
      }, 200);
    } 
    else if (!active) {
      clearBoard();
      content.font = "bold 50px serif";
      content.fillStyle = "white";
      content.textAlign = "center";
      content.fillText("Game Over!!", width / 2, height / 2);
    }
}

function clearBoard(){
    content.fillStyle = "#1ea098ff";
    content.fillRect (0,0,width,height);
}

function keypress(event){
    if (!started) {
      started = true;
      nexttrip();
    }
    const left = 37;
    const up = 38;
    const right = 39;
    const down = 40;

    switch (true) {
      case event.keyCode == left && xvel != unit:
        xvel = -unit;
        yvel = 0;
        break;

      case event.keyCode == right && xvel != -unit:
        xvel = unit;
        yvel = 0;
        break;

      case event.keyCode == up && yvel != unit:
        xvel = 0;
        yvel = -unit;
        break;

      case event.keyCode == down && yvel != -unit:
        xvel = 0;
        yvel = unit;
        break;
    }
}


function gameover(){
    switch(true){
        case(snake[0].x < 0):
        case(snake[0].x>width):
        case(snake[0].y<0):
        case(snake[0].y>height):
            active = false;
            break;

    }

}

