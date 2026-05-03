let uS = 0;
let cS = 0;
let choices = document.querySelectorAll(".choice");
let uScore = document.querySelector("#userScore");
let cScore = document.querySelector("#compScore");
let para = document.querySelector("#win");
let f = document.querySelector(".final");
let final = document.querySelector("#finalWinner");
let resetBtn = document.querySelector("#resetBtn");
let newBtn = document.querySelector("#newBtn");
function disableImg(){
    for(let ch of choices){
        ch.removeEventListener("click",handleChoiceClick);
    }
} 
function enableImg(){
    for(let ch of choices){
        ch.addEventListener("click",handleChoiceClick);
    }
}
function reset(){
uScore.innerText = 0;
cScore.innerText = 0;
uS = 0;
cS = 0;
para.innerText = `Play Your Move`;
para.style.backgroundColor = "#2b2a36";
enableImg();
f.classList.add("hide");
} 
function drawGame(){
    para.innerText = "Game is Draw";
    para.style.backgroundColor = "orange";
}

function playGame(userCh){
let comCh = compChoice();
if(userCh === comCh){
    drawGame();
}
else{
    let userWin = true;
        if(userCh === "rock"){
            // comp choice must be paper or scissor
            userWin = comCh === "paper" ? false : true ;
        }
        else if(userCh === "paper"){
             // comp rock , scissor
             userWin = comCh === "scissor" ? false : true;
        }
        else {
            // comp rock,paper
            userWin = comCh === "rock" ? false : true;
        }
    showWinner(comCh,userWin,userCh);  
}
}
function showWinner(ccc,uWin,userCh){
    if(uWin){
       para.innerText = `You Win. Your ${userCh} beat Computer's ${ccc}`;
       para.style.backgroundColor = "green";
       uS++;
       uScore.innerText = uS;
    }
    else{
        para.innerText = `You Lose. Computer's ${ccc} beat Your ${userCh}`;
        para.style.backgroundColor = "red";
        cS++;
        cScore.innerText = cS;
     }
     if(uS === 10){
        final.innerText = `Congratulation, You Won\n Do You Want To Play Again`;
        final.style.color = "rgb(14, 138, 14)";
        disableImg();
        f.classList.remove("hide");
     }
     if(cS === 10){
        final.innerText = `YOU LOSE THE GAME, BETTER LUCK NEXT TIME`;
        final.style.color = "rgb(255, 48, 48)";
        disableImg();
        f.classList.remove("hide");
     }
}
function compChoice(){
//rock,paper,scissor.
const index = ["rock","paper","scissor"];
let userC = Math.floor(Math.random()*3); 
return index[userC];
}
const handleChoiceClick = (event)=>{
    let userChoice = event.currentTarget.getAttribute("id");
    playGame(userChoice);
}
choices.forEach((choice)=>{
choice.addEventListener("click",handleChoiceClick)
})

resetBtn.addEventListener("click",reset);
newBtn.addEventListener("click",reset);