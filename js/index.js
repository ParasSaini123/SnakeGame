let inputDir = {x:0,y:0};
const foodSound = new Audio("../music/food.mp3");
const gameOverSound = new Audio("../music/gameover.mp3");
const musicSound = new Audio("../music/music.mp3");
const moveSound = new Audio("../music/move.mp3");
let speed = 5;
let lastPaintTime = 0;
let score =0;
let hiscoreval =0;
  const scoreBox = document.querySelector("#scoreBox");
   const hiscoreBox = document.querySelector("#hiscoreBox");

let snakearr = [
{
    x:13,y:15
}
];

 food = {
    x:7,y:12
};


function main(ctime){
    window.requestAnimationFrame(main);
    // console.log(ctime);
    if((ctime - lastPaintTime)/1000 < 1/speed)
        return;
    
    lastPaintTime = ctime;
    gameEngine();
}
function isCollide(snake) {
    //If you bump into youself
    for (let i = 1; i < snake.length; i++) {
        if(snake[i].x === snake[0].x && snake[i].y === snake[0].y){

            return true;
        }      
    }
    //if you bump into the wall
     if(snake[0].x >=18 || snake[0].x <=0  ||  snake[0].y >=18 || snake[0].y <=0 ){

            return true;
        }
       
    return false;
}


function gameEngine(){
    //Updating The Snake Array And Food
if(isCollide(snakearr)){

    gameOverSound.play();
    musicSound.pause();
    inputDir ={x:0,y:0};
    alert("Game Over.Press any Key Restart");
    snakearr = [{x:13,y:15}];
    // musicSound.play();
     score =0;
     speed= 5;

}
//if you have eaten the food,increment the score and regenerate the food
if(snakearr[0].y === food.y && snakearr[0].x === food.x){

    foodSound.play();
    score+=1;
   
        if(score%5==0){

            speed+=2;
        }
        
    
   snakearr.unshift({x:snakearr[0].x + inputDir.x,y:snakearr[0].y + inputDir.y});
    if(score > hiscoreval){
     
        hiscoreval = score;
        localStorage.setItem("hiscore",JSON.stringify(hiscoreval));
       

}
   
 scoreBox.innerHTML = "Score: "+score;
    hiscoreBox.innerHTML = "HiScore :"+hiscoreval;
   
    let a =2;
    let b = 16;
    // food ={x:Math.floor(Math.random()*(b-a+1))+a,y:Math.floor(Math.random()*(b-a+1))+a};
        food = {
  x: Math.floor(Math.random() * (b - a + 1)) + a,
  y: Math.floor(Math.random() * (b - a + 1)) + a
};

}

//Moving The Snake
for(let i=snakearr.length-2;i>=0; i--){


    snakearr[i+1] = {...snakearr[i]};
}
snakearr[0].x +=inputDir.x;
snakearr[0].y +=inputDir.y;


    let board = document.querySelector("#board");
    //Display Snake and Food
    //Display Snake
        board.innerHTML = "";
    snakearr.forEach((e,index)=>{

        snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
       
        if(index === 0){
               snakeElement.classList.add("head");
        }
        else{
 snakeElement.classList.add("snake");

        }
        board.appendChild(snakeElement);
    });

    //Displaying Food
        foodElement = document.createElement('div');
        foodElement.style.gridRowStart = food.y;
        foodElement.style.gridColumnStart = food.x;
        foodElement.classList.add("food");
        board.appendChild(foodElement);
}


//Main Logic Start Here


window.requestAnimationFrame(main);
window.addEventListener('keydown',e=>{
inputDir = {
    x:0,y:1
}//Start The Game
    moveSound.play();

    switch(e.key){

case "ArrowUp":
    console.log("ArrowUp");
  inputDir.x = 0;
  inputDir.y = -1;
    break;
    
    case "ArrowDown":
    console.log("ArrowDown");
    inputDir.x =0;
  inputDir.y = 1;
    break;
    case "ArrowLeft":
    console.log("ArrowLeft");
    inputDir.x = -1;
  inputDir.y = 0;
    break;
    case "ArrowRight":
    console.log("ArrowRight");
    inputDir.x = 1;
  inputDir.y = 0;
    break;
    default:
        break;

    }
})
//High Score Logic
let hiscore = localStorage.getItem("hiscore");
if(hiscore === null){

    hiscoreval =0;
    localStorage.setItem("hiscore",JSON.stringify(hiscoreval));
}
else{

    hiscoreval = JSON.parse(hiscore);
    hiscoreBox.innerHTML = "HiScore: "+hiscoreval;
}