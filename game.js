let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");

const userScorePara = document.querySelector("#user-score")
const compScorePara = document.querySelector("#comp-score")
const msg = document.querySelector("#msg")
const genCompChoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx]
}
const drawGame = () => {
    console.log("Game was draw")
    if (msg) {
        msg.innerText = "It's a draw.";
        msg.style.backgroundColor = "black"
    }
}
showWinner = (userWin, userChoice, CompChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win your ${userChoice} beats ${CompChoice}`
        msg.style.backgroundColor = "green"
    } else {
        compScore++
        compScorePara.innerText = compScore;
        msg.innerText = `You lost ${CompChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
    }
}
const playGame = (userChoice) => {
    console.log("user choice=", userChoice)
    // Get Computer choice
    const CompChoice = genCompChoice();
    console.log("comp choice=", CompChoice)
    if (userChoice === CompChoice) {
        // Draw
        drawGame()
    } else {
        let userWin = true;
        if (userChoice === 'rock') {
            // scissors,paper
            userWin = CompChoice === 'paper' ? false : true
        } else if (userChoice == 'paper') {
            // rock,scissors
            userWin = CompChoice === 'scissors' ? false : true
        } else {
            // rock,paper
            userWin = CompChoice === 'rock' ? false : true
        }
        showWinner(userWin, userChoice, CompChoice)
    }
}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id")
        playGame(userChoice)
    });
});