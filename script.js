let gameNumber = 0;
let humanScore = 0;
let computerScore = 0;
const btn1 = document.querySelector('#rock');
const btn2 = document.querySelector('#paper');
const btn3 = document.querySelector('#scissors');
const text = document.querySelector('#txt')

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

    function getComputerValInText(ctrchoice) {
        if (ctrchoice === 1) {
            return "Rock"
        } else if (ctrchoice === 2) {
            return "Paper"
        } else { return "Scissors" }
    }

    if (humanChouce === computerChoice) {
        text.innerText = `Computer Picked ${getComputerValInText(computerChoice)}. It's a draw! `
    }
}


