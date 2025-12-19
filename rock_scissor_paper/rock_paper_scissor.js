let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");

//For Generating Random Computer Choice
const genCompChoice = () => {
    const options = ["rock" ,"paper" , "scissors"];
   const randomIdx= Math.floor(Math.random()*3);
   return options[randomIdx];

}

const drawGame = () => {
    console.log("Game was draw");
    msg.innerText="Game was Draw";
}

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        msg.innerText=`U Win. Your ${userChoice} beats ${compChoice}`;
        console.log("U Win !");
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        msg.innerText=`U Lose . Computers ${compChoice} beats your ${userChoice}`;
        console.log("U Loose");
         msg.style.backgroundColor="red";
    }
}
const playGame = (userChoice) => {
    console.log("User Choice=",userChoice);
    const compChoice =genCompChoice();
    console.log("Comp Choice =",compChoice);

    if(userChoice===compChoice){
        drawGame();

    }

    else{
        let userWin=true;
        if(userChoice==='rock'){
            //Paper or scissor
            userWin=compChoice==="paper" ? false : true ;

        }

        else if(userChoice==='paper'){
            //Rock or scissor
            userWin=compChoice==="rock" ? true : false ;
        }
        else{
            // for Scissor
            //rock or paper
            userWin=compChoice==="rock" ? false : true ;
        }

        showWinner(userWin,userChoice,compChoice);
    }


}

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });

});