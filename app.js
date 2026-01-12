let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const genCompChoice = () =>{
    const options = ["rock","paper","scissors"];
    const randomIdx = Math.floor(Math.random()*3);
    return options[randomIdx];
}
const drawGame = () =>{
    msg.innerText = "Game was Draw , Play Again."
    msg.style.backgroundColor = "blue";
}
const showWinner = (userWin, userChoice, compChoice) =>{
       if(userWin) {
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Win!  Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
       } else {
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = ` You Lose! ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "Red";
       }
};
const playGame = (userChoice) =>{
    //Generate Computer Choice
    const compChoice = genCompChoice();
    
    if(userChoice===compChoice){
        //draw game
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock"){
            //scissors , paper
         let userWin = compChoice === "paper" ? false : true;        
        }else if(userChoice === "paper"){ 
            //rock , scissors 
            userWin = compChoice === "scissors" ? false : true;
        } else{
            // rock , paper
         userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
        }
    }
choices.forEach((choice) =>{
    choice.addEventListener("click" ,() =>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});