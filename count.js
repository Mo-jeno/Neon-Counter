const number = document.getElementById('number');

const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

let count = 0;
let interval = null;

// Get Sounds
const tick = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');
tick.volume = 0.5;




// Run Counter
startBtn.addEventListener('click', () => {
  if (interval !== null) return;
  
  interval = setInterval(() => {
    count++;
    number.textContent = count;
    randomColor();
    playTick();
    
    number.style.transform = "scale(1.3)";
    
    setTimeout(() => {
      number.style.transform = "scale(1)"
    }, 150);
    
    
  }, 1000);
});

// Stop Counter
stopBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
});

// Reset Counter
resetBtn.addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  count = 0;
  
  document.body.style.background = '#333';
  number.textContent = count;
});


// Random Color
function randomColor() {
  let random = Math.floor(Math.random() * 360);
  
  document.body.style.transition = "0.5s";
  document.body.style.background = `hsl(${random}, 70%, 30%)`;
}


// Running Sounds
function playTick() {
  tick.currentTime = 0;
  tick.play();
}