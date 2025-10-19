// 🔹 Switch Between Games
function showGame(gameId) {
  document.querySelectorAll('.game').forEach(game => game.classList.add('hidden'));
  document.getElementById(gameId).classList.remove('hidden');
}

// 🔹 Rock Paper Scissors
function playRPS(userChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = '';
  if (userChoice === computerChoice) result = "It's a tie!";
  else if (
    (userChoice === 'rock' && computerChoice === 'scissors') ||
    (userChoice === 'paper' && computerChoice === 'rock') ||
    (userChoice === 'scissors' && computerChoice === 'paper')
  ) result = "You win! 🎉";
  else result = "You lose! 😢";

  document.getElementById('rps-result').textContent =
    `You chose ${userChoice}, Computer chose ${computerChoice}. ${result}`;
}

// 🔹 Balloon Game
let score = 0;
let gameActive = false;

function startBalloonGame() {
  const area = document.getElementById('balloon-area');
  area.innerHTML = '';
  score = 0;
  gameActive = true;
  document.getElementById('balloon-score').textContent = "Score: 0";

  const gameDuration = 10000; // 10 seconds
  const balloonInterval = setInterval(createBalloon, 800);

  setTimeout(() => {
    clearInterval(balloonInterval);
    gameActive = false;
    area.innerHTML = '';
    alert(`Time's up! 🎉 Your score: ${score}`);
  }, gameDuration);
}

function createBalloon() {
  if (!gameActive) return;

  const area = document.getElementById('balloon-area');
  const balloon = document.createElement('span');
  balloon.textContent = '🎈';
  balloon.classList.add('balloon');

  balloon.style.left = Math.random() * 260 + 'px';
  balloon.style.top = Math.random() * 260 + 'px';

  // When clicked, increase score and remove balloon
  balloon.onclick = () => {
    score++;
    document.getElementById('balloon-score').textContent = `Score: ${score}`;
    balloon.remove();
  };

  area.appendChild(balloon);

  // Let balloon stay for 3 seconds before disappearing automatically
  setTimeout(() => {
    if (balloon.parentElement) balloon.remove();
  }, 3000);
}
