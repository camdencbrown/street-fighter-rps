// Game state
let playerScore = 0;
let computerScore = 0;

// DOM elements
const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const playerChoiceElement = document.getElementById('player-choice');
const computerChoiceElement = document.getElementById('computer-choice');
const resultMessageElement = document.getElementById('result-message');
const playAgainButton = document.getElementById('play-again');
const battleEffectsElement = document.getElementById('battle-effects');
const playerFighter = document.getElementById('player-fighter');
const computerFighter = document.getElementById('computer-fighter');

// Choice buttons
const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');

// Choice emojis
const choiceEmojis = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

// Game choices
const choices = ['rock', 'paper', 'scissors'];

// Add event listeners to choice buttons
rockButton.addEventListener('click', () => playGame('rock'));
paperButton.addEventListener('click', () => playGame('paper'));
scissorsButton.addEventListener('click', () => playGame('scissors'));
playAgainButton.addEventListener('click', resetGame);

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }
    
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

function updateDisplay(playerChoice, computerChoice, winner) {
    // Update choice displays with epic battle effects
    playerChoiceElement.textContent = choiceEmojis[playerChoice];
    computerChoiceElement.textContent = choiceEmojis[computerChoice];
    
    // EPIC BATTLE EFFECTS!
    let battleEffect = '';
    let message = '';
    
    if (winner === 'tie') {
        message = "💥 CLASH! EQUAL POWER! 💥";
        battleEffect = '⚡💥⚡';
        playerFighter.style.animation = 'fighterBounce 0.5s ease-in-out 3';
        computerFighter.style.animation = 'fighterBounce 0.5s ease-in-out 3';
    } else if (winner === 'player') {
        if (playerChoice === 'rock' && computerChoice === 'scissors') {
            message = "💀 ROCK SMASH DESTROYS SCISSORS! FATALITY! 💀";
            battleEffect = '💥🔥💀';
        } else if (playerChoice === 'paper' && computerChoice === 'rock') {
            message = "🛡️ PAPER SHIELD WRAPS THE ROCK! VICTORY! 🛡️";
            battleEffect = '🌟✨🏆';
        } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
            message = "⚔️ SCISSOR BLADE CUTS THROUGH! PERFECT SLICE! ⚔️";
            battleEffect = '💥⚡🗡️';
        }
        playerScore++;
        playerFighter.className = 'fighter battle-winner';
        computerFighter.className = 'fighter battle-loser';
    } else {
        if (computerChoice === 'rock' && playerChoice === 'scissors') {
            message = "💀 CPU ROCK SMASH! YOU'VE BEEN CRUSHED! 💀";
            battleEffect = '☠️💥💀';
        } else if (computerChoice === 'paper' && playerChoice === 'rock') {
            message = "🤖 CPU PAPER SHIELD BLOCKS! COMPUTER DOMINANCE! 🤖";
            battleEffect = '🛡️💻⚡';
        } else if (computerChoice === 'scissors' && playerChoice === 'paper') {
            message = "⚔️ CPU SCISSOR BLADE! YOU'VE BEEN SLICED! ⚔️";
            battleEffect = '💥🤖🗡️';
        }
        computerScore++;
        computerFighter.className = 'fighter battle-winner';
        playerFighter.className = 'fighter battle-loser';
    }
    
    // Show epic battle effects
    battleEffectsElement.textContent = battleEffect;
    battleEffectsElement.style.animation = 'victoryShake 1s ease-in-out';
    
    resultMessageElement.textContent = message;
    resultMessageElement.style.animation = 'messageGlow 0.5s ease-in-out 3';
    
    // Update scores
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    
    // Show play again button
    playAgainButton.style.display = 'inline-block';
    
    // Check for game over (first to 5 wins)
    if (playerScore >= 5 || computerScore >= 5) {
        setTimeout(showGameOver, 2000); // Delay for dramatic effect
    }
}

function showGameOver() {
    let gameOverMessage = '';
    let finalBattleEffect = '';
    
    if (playerScore >= 5) {
        gameOverMessage = `🏆 ULTIMATE VICTORY! CAMDEN IS THE CHAMPION! 🏆 Final Score: ${playerScore}-${computerScore}`;
        finalBattleEffect = '🏆👑🎉🏆👑🎉';
        playerFighter.style.animation = 'victoryShake 2s ease-in-out infinite';
        computerFighter.style.animation = 'defeatFade 2s ease-in-out infinite';
    } else {
        gameOverMessage = `💀 GAME OVER! CPU DOMINATION! 💀 Final Score: ${computerScore}-${playerScore}`;
        finalBattleEffect = '💀🤖☠️💀🤖☠️';
        computerFighter.style.animation = 'victoryShake 2s ease-in-out infinite';
        playerFighter.style.animation = 'defeatFade 2s ease-in-out infinite';
    }
    
    resultMessageElement.textContent = gameOverMessage;
    battleEffectsElement.textContent = finalBattleEffect;
    battleEffectsElement.style.animation = 'victoryShake 1s ease-in-out infinite';
    
    // Disable choice buttons with epic style
    const choiceButtons = document.querySelectorAll('.fighter-move');
    choiceButtons.forEach(button => {
        button.disabled = true;
        button.style.opacity = '0.3';
        button.style.cursor = 'not-allowed';
        button.style.filter = 'grayscale(100%)';
    });
    
    // Change play again button text
    playAgainButton.textContent = '🔄 NEW BATTLE';
}

function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const winner = determineWinner(playerChoice, computerChoice);
    
    updateDisplay(playerChoice, computerChoice, winner);
}

function resetGame() {
    // Reset for next round or new game
    playerChoiceElement.textContent = '❓';
    computerChoiceElement.textContent = '❓';
    resultMessageElement.textContent = 'Choose your attack to start the battle!';
    battleEffectsElement.textContent = '';
    playAgainButton.style.display = 'none';
    
    // Reset fighter animations
    playerFighter.className = 'fighter';
    computerFighter.className = 'fighter';
    playerFighter.style.animation = 'fighterBounce 1s ease-in-out infinite';
    computerFighter.style.animation = 'fighterBounce 1s ease-in-out infinite';
    
    // If it was a complete game reset
    if (playerScore >= 5 || computerScore >= 5) {
        playerScore = 0;
        computerScore = 0;
        playerScoreElement.textContent = '0';
        computerScoreElement.textContent = '0';
        
        // Re-enable choice buttons with epic restoration
        const choiceButtons = document.querySelectorAll('.fighter-move');
        choiceButtons.forEach(button => {
            button.disabled = false;
            button.style.opacity = '1';
            button.style.cursor = 'pointer';
            button.style.filter = 'none';
        });
        
        playAgainButton.textContent = '🔄 REMATCH';
        resultMessageElement.textContent = '⚔️ NEW BATTLE BEGINS! CHOOSE YOUR ATTACK! ⚔️';
    }
}

// Add EPIC attack animations when battle buttons are clicked
document.querySelectorAll('.fighter-move').forEach(button => {
    button.addEventListener('click', function() {
        // Epic button attack animation
        this.style.transform = 'scale(0.9) rotate(-5deg)';
        this.style.boxShadow = '0 25px 40px rgba(255, 0, 0, 0.8)';
        
        setTimeout(() => {
            this.style.transform = '';
            this.style.boxShadow = '';
        }, 200);
        
        // Screen shake effect
        document.body.style.animation = 'attackShake 0.3s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    });
});