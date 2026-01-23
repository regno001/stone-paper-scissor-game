let userScore =0;
let compScore =0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScoreUpdate = document.querySelector("#user-score");
const compScoreUpdate = document.querySelector("#comp-score");

const genCompChoice= ()=>{
  const option = ["rock" , "paper" , "scissor"];
  const comp = Math.floor(Math.random()*3);
  return option[comp];
};


const drawGame = () =>{
  console.log("game was Drawn");
  msg.innerText = "Draw";

 
};
const showWinner=(userWin)=>{
if(userWin==true){
  console.log("you won");
  msg.innerText = "You won";
  userScore++;
 userScoreUpdate.innerText=userScore;

}else{
  console.log("you loose");
  msg.innerText = "You loose";
  compScore++;
 compScoreUpdate.innerText=compScore;

}
};

const playGame= (userChoice)=>{
console.log("user choice =" , userChoice)
const compChoice = genCompChoice();
console.log("comp choice = ", compChoice);
if(userChoice === compChoice){
  drawGame();
}else{
  let userWin =true;
  if(userChoice==="rock"){
    userWin = compChoice==="paper"?false:true;

  }else if(userChoice==="paper"){
    userWin = compChoice ==="rock"?true:false;
  }else{
    userWin=compChoice==="paper"?true:false;
  }
  showWinner(userWin);

}
};




choices.forEach((choice)=>{
  choice.addEventListener("click" , ()=>{
  const userChoice = choice.getAttribute("id");
  
  playGame(userChoice);
  })
})