let gameNumber = 0;
const btn1 = document.querySelector('#rock');
const btn2 = document.querySelector('#paper');
const btn3 = document.querySelector('#scissors');
const text = document.querySelector('#txt')
let humanScore = 0;
let computerScore = 0;
btn1.onclick = startGame;
btn2.onclick = startGame;
btn3.onclick = startGame;


function startGame() {
    btn1.innerText = "Rock";
    btn2.innerText = "Paper";
    btn3.innerText = "Scissors";
    text.innerText = "Make your choice";
    btn1.onclick = () => {
        playGame(1);
    }
    btn2.onclick = () => {
        playGame(2);
    }
    btn3.onclick = () => {
        playGame(3);
    }
}
function playGame(playerInput) {
    const humanChoice = playerInput;
    const computerChoice = Math.floor(Math.random() * 3) + 1;

    function resetGame() {
        humanScore = 0;
        computerScore = 0;
        btn1.onclick = startGame;
        btn2.onclick = startGame;
        btn3.onclick = startGame;
        btn1.innerText = "Start Game";
        btn2.innerText = "Start Game";
        btn3.innerText = "Start Game";
    }

    function getComputerValInText(ctrchoice) {
        if (ctrchoice === 1) {
            return "Rock"
        } else if (ctrchoice === 2) {
            return "Paper"
        } else { return "Scissors" }
    }

    if (humanChoice === computerChoice) {
        text.innerText = `Computer Picked ${getComputerValInText(computerChoice)}. It's a draw! Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your move to continue.`
    } else if (computerChoice === 1 && humanChoice === 2) {
        // Human wins
        humanScore += 1;
        text.innerText = `You win! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    } else if (computerChoice === 2 && humanChoice === 1) {
        // computer wins
        computerScore += 1;
        text.innerText = `You Lost! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    } else if (computerChoice === 1 && humanChoice === 3) {
        // computer wins
        computerScore += 1;
        text.innerText = `You Lost! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    } else if (computerChoice === 3 && humanChoice === 1) {
        // human wins
        humanScore += 1;
        text.innerText = `You win! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    } else if (computerChoice === 2 && humanChoice === 3) {
        // human wins
        humanScore += 1;
        text.innerText = `You win! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    } else if (computerChoice === 3 && humanChoice === 2) {
        // computer wins
        computerScore += 1;
        text.innerText = `You Lost! Computer picked ${getComputerValInText(computerChoice)}. Computer Score: ${computerScore}, Your Score: ${humanScore}
        Make your next move to continue.`
    }

    if (humanScore > 2) {
        text.innerText = `Congratulations, you have won! You scored ${humanScore}, Computer scored ${computerScore} /n
        Press any button below to play again.`
        btn1.innerText = "Play Again";
        btn2.innerText = "Play Again";
        btn3.innerText = "Play Again";
        btn1.onclick = resetGame;
        btn2.onclick = resetGame;
        btn3.onclick = resetGame;
    } else if (computerScore > 2) {
        text.innerText = `You have lost! You scored ${humanScore}, Computer scored ${computerScore}. Better luck next time. 
        Press any button below to play again.`
        btn1.innerText = "Play Again";
        btn2.innerText = "Play Again";
        btn3.innerText = "Play Again";
        btn1.onclick = resetGame;
        btn2.onclick = resetGame;
        btn3.onclick = resetGame;
    }


}


