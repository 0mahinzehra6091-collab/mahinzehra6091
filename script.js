 //  Function for sounds 
  function sounds(id){
    const sound = document.getElementById(id);
     if (sound) {
    sound.currentTime = 0; 
    sound.play(); 
  };
  };
  // function for flip error handling
  let timerRunning = true; 
  function pauseTimer() {
    timerRunning = false;
}
function resumeTimer() {
    timerRunning = true;
}
// OVERLAY JS
const mainContent = document.getElementById('mainContent');
const overlay = document.querySelector('.overlay');
const creatorOverlay = document.getElementById('creatorOverlay');
const rulesOverlay = document.getElementById('rulesOverlay');
const endGameOverlay = document.getElementById("endGameOverlay");
function showModal1() {
        overlay.style.display = 'flex';
        creatorOverlay.style.display = 'block';
        rulesOverlay.style.display = 'none';
        mainContent.style.filter = 'blur(5px)';
}
function showModal2() {
  creatorOverlay.style.display = 'none';
  rulesOverlay.style.display = 'block';
  mainContent.style.filter = 'blur(5px)';
  mainContent.style.pointerEvents = 'none';
  mainContent.style.userSelect = 'none';
}
function hideOverlay() {
  overlay.style.display = 'none';
  mainContent.style.filter = '';
  mainContent.style.pointerEvents = '';
  mainContent.style.userSelect = '';
}
function showEndGameOverlay() {
  overlay.style.display = "flex"; // show overlay container again
  creatorOverlay.style.display = "none";
  rulesOverlay.style.display = "none";
  document.getElementById("mainContent").style.display = "none";
  document.getElementById("endGameOverlay").style.display = "block";
} 
// Restart button (overlay)
document.getElementById("restartOverlayBtn").addEventListener("click", function() {
  document.getElementById("endGameOverlay").style.display = "none";  
  document.getElementById("mainContent").style.display = "block";  
  currentLevelIndex = 0;  
  currentLevel = levels[currentLevelIndex];
  startLevel();
});
document.querySelector('.nextBtn').addEventListener('click', showModal2);
document.querySelector('.startGame').addEventListener('click', hideOverlay);
document.addEventListener('DOMContentLoaded', () => {
  showModal1();
});
let images =[
    "images/1.png", "images/2.png", "images/3.png", "images/4.png", "images/5.png", "images/6.png",
    "images/7.png", "images/8.png"
  ]
  // Array for levels 
  const levels = [
    { name:"level 1", pair:4, time:35 },
    { name:"level 2", pair:6, time:35 },
    { name:"level 3", pair:8, time:35 }
  ];
// FUNCTION(Generating Cards)
  function generateCards() {
    gameboard.innerHTML = "";
    cards.forEach(num => {
      let card = document.createElement("div");
      card.classList.add("card");
      card.dataset.value = num;

      let inner = document.createElement("div");
      inner.classList.add("card-inner");

      let front = document.createElement("div");
      front.classList.add("card-front");
      front.textContent = "?";

      let back = document.createElement("div");
      back.classList.add("card-back");
     
      let img = document.createElement("img"); 
      img.alt = "card" + num ;
      img.src = images[num - 1];                
      img.style.width = "80%";
      img.style.height = "80%";
      img.style.objectFit = "contain";

      back.appendChild(img);
      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);
      gameboard.appendChild(card);
    });
};
// FUNCTION (level completion music so that background and level completion music dont everlap)
  function levelCompletionMusic(){
  bgMusic.pause();

  const levelComplete = document.getElementById("levelComplete");
  levelComplete.currentTime = 0;
  levelComplete.play();

  levelComplete.onended = () => {
  bgMusic.play();
  };
};

// Flip Logic
  function FlipLogic(){
  let allCards = document.querySelectorAll(".card");
  allCards.forEach(card=>{

  card.addEventListener("click", ()=>{
  if (card.classList.contains("matched")) return;
  if (card.classList.contains("flipped")) {
  pauseTimer();
  alert("You already flipped this card!");
  resumeTimer(); 
  return;
  }
  if (flippedCards.length === 2) {
  pauseTimer();
  alert("You can only flip two cards at a time!");
  resumeTimer();
  return;
            }

  card.classList.add("flipped");
  flippedCards.push(card);
  moves++;
  document.getElementById("moves").textContent = "MOVES: "+moves;

  let [card1, card2] = flippedCards;
  if(card1 && card2){ // only check when two cards are flipped
  if(card1.dataset.value === card2.dataset.value){
  matchedPairs++;
  document.getElementById("pair").textContent = "PAIRS: "+matchedPairs;
  flippedCards = [];

// move to next level
  if(matchedPairs === currentLevel.pair){
   setTimeout(()=>{
    
    levelCompletionMusic();
    alert(currentLevel.name + " Completed!");
    currentLevelIndex++; 

    if(currentLevelIndex < levels.length){
     currentLevel = levels[currentLevelIndex];

      startLevel(); 
        } else {
             clearInterval(timer);
            levelCompletionMusic();
            showEndGameOverlay();
          }
    }, 500);
  };
   } else {
      setTimeout(()=>{
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = [];
          },1000);
        };
      };
    });
  });
};
// Function for cards shuffling
  function shuffle(array){
    for(let i=array.length-1;i>0;i--){
      let a = Math.floor(Math.random()*(i+1));
      [array[i],array[a]] = [array[a],array[i]];
    }
  }
  //  function for restarting level
   function restartLevel() {
  startLevel();
 
}
  // Function for timer
    function startTimer(){
   clearInterval(timer);
   timeLeft = currentLevel.time;
   document.getElementById("time").textContent = "TIME: " + timeLeft;

  timer = setInterval(() => {
    if(!timerRunning) return; // skip if timer is paused

    timeLeft--;
    document.getElementById("time").textContent = "TIME: " + timeLeft;

    if(timeLeft <= 0){
      alert("⏰ Time's up! Game Over.\nClick the ok button to play again.");
      bgMusic.pause();
      sounds("gameOver");
      clearInterval(timer);
      restartLevel();
      startTimer();
      bgMusic.play();
    }
  }, 1000);
}
// BackGround Music
 const bgMusic = document.getElementById("backgroundSound");
  bgMusic.volume = 0.5;

  document.querySelector(".startGame").addEventListener("click", () => {
  bgMusic.play().catch(() => {
  
    });
});
// Option to mute and unmute background music
  const muteDiv = document.getElementById("mute");
  const unmuteDiv = document.getElementById("unmute");

  function updateMuteUI() {
  if (bgMusic.muted) {
    muteDiv.style.display = "inline";
    unmuteDiv.style.display = "none";
  } else {
    muteDiv.style.display = "none";
    unmuteDiv.style.display = "inline";
  }
}

unmuteDiv.addEventListener("click", () => {
  bgMusic.muted = true;
  updateMuteUI();
});

muteDiv.addEventListener("click", () => {
  bgMusic.muted = false;
  updateMuteUI();
});

// when game starts, play bg music once
document.querySelector(".startGame").addEventListener("click", () => {
  bgMusic.play().catch(() => {});
  updateMuteUI();
});


let currentLevelIndex = 0;
let currentLevel = levels[currentLevelIndex];
let gameboard = document.getElementById("gameBoard");
let cards = [1,1,2,2,3,3,4,4];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;
let timeLeft = currentLevel.time;
let timer;

function startLevel() {
  if(currentLevelIndex === 0) cards = [1,1,2,2,3,3,4,4];
  if(currentLevelIndex === 1) cards = [1,1,2,2,3,3,4,4,5,5,6,6];
  if(currentLevelIndex === 2) cards = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];

  flippedCards = [];
  moves = 0;
  matchedPairs = 0;
  timeLeft = currentLevel.time;

  document.getElementById("moves").textContent = "MOVES: " + moves;
  document.getElementById("pair").textContent = "PAIRS: " + matchedPairs;
  document.getElementById("level").textContent = "LEVEL: " + (currentLevelIndex + 1);

  shuffle(cards);
  generateCards();
  FlipLogic();
  startTimer();
  updateMuteUI();

};

// first level
document.querySelector('.startGame').addEventListener('click', () => {
    hideOverlay();
    startLevel(); 
});

// Restart
document.getElementById("restartGameBtn").addEventListener("click", ()=>{
  flippedCards = [];
  moves = 0;
  matchedPairs = 0;
  timeLeft = currentLevel.time;
  document.getElementById("moves").textContent = "MOVES: " + moves;
  document.getElementById("pair").textContent = "PAIRS: " + matchedPairs;
  startLevel();
});

  