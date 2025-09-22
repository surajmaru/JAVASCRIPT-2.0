let userScore = 0;
let compScore  = 0;

let uscore = document.querySelector("#user-score");
let cscore = document.querySelector("#comp-score");


let choices = document.querySelectorAll(".choice");


let genCompChoice = ()=>{

    let options = ["rock","paper","scissors"];
 
    let randomIndex = Math.floor(Math.random() * 3);

    let msg = document.querySelector("#msg");

    return options[randomIndex];

    //math.floor to remove the decimal points
}




let showWinner = (userWin, userChoice, computerChoice)=>{
if(userWin){
    userScore++;
    uscore.innerHTML = userScore;
    console.log("win");
    msg.innerText = `You Win!, your ${userChoice} beats ${computerChoice}`;
    msg.style.backgroundColor = "green";
    msg.style.opacity = "1";


}else{
    compScore++;
    cscore.innerHTML = compScore;

    console.log("lost");
    msg.innerText = `You Lost!, ${computerChoice} beats your ${userChoice}` ;
    msg.style.backgroundColor = "red";
    msg.style.opacity = "1";




}}



let playGame = (userChoice)=>{
const computerChoice = genCompChoice();
console.log("your move =" ,userChoice );
console.log("comp move =" ,computerChoice );

if(userChoice === computerChoice){
console.log("drawwww");
    msg.innerText = "Draw Play Again!";
    msg.style.backgroundColor = "grey";
    msg.style.opacity = "1";


}

else{

let userWin = true;

if(userChoice === "rock"){
// paper, scissors
userWin = computerChoice === "paper" ? false : true;

}else if(userChoice === "paper"){
// rock, scissors
    userWin = computerChoice === "scissors" ? false : true;


}else if(userChoice === "scissors"){
// rock, paper
   userWin =  computerChoice === "rock" ? false : true;
}

showWinner(userWin, userChoice, computerChoice);


}

}


choices.forEach((choice) =>{
choice.addEventListener("click", ()=>{

let userChoice = choice.getAttribute("id");
playGame(userChoice);
})

})