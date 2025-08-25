const sub = document.querySelector("#btn");
const inp = document.querySelector("#guess");
const prv = document.querySelector("#prevGuess");
const atm = document.querySelector("#attempts");
const msg = document.querySelector("#message");
const rsl = document.querySelector('#resultParas')

const p = document.createElement('p')
let random = parseInt(Math.random() * 100 + 1)
let playing = true
let prevGuess = []
let numGuesses = 1

//validates whther input format is correct or not
function validateGuess(guess){

  if(guess===""||isNaN(guess)){
     alert("Please Enter a Valid Number")
  } else if(guess < 1){
    alert("Please Enter a Number Greater Than or Equal to 1");
  } else if(guess > 100){
    alert("Please Enter a Number Less Than or Equal to 100");
  } else {
    prevGuess.push(guess)
    if(numGuesses>=10){
      displayGuess(guess)
      displayMessage(`GameOver. Random Number Was ${random}`)
      endGame()
    } else {
      displayGuess(guess)
      checkGuess(guess)
    }
  }
}

// checks whether guess is correct or not
function checkGuess(guess){
 if(guess === random){
  displayMessage(`You guessed it right:`)
  endGame()
 } else if ( guess < random){
  displayMessage(`Number is TOO LOW`)
 } else {
  displayMessage(`Number is TOO HIGH`);
 }
}

// display messages on UI
function displayGuess(guess){
  inp.value = ""
  prv.innerHTML += `${guess}, `
  numGuesses++;
  atm.innerHTML = `${11 - numGuesses}`;
}

// displays a message 
function displayMessage(message){
   msg.innerHTML = `<h2>${message}</h2>`;
}



function endGame(guess){
  inp.value = "";
  inp.setAttribute('disabled',"")
  p.classList.add('button')
  p.innerHTML = `<h2 id="newGame">Start New Game</h2>`
  rsl.appendChild(p)
  playing=false
  newGame()
}

function newGame(guess){
  const start = document.querySelector('#newGame')
  start.addEventListener('click',(e)=>{
    random = parseInt(Math.random() * 100 + 1);
    prevGuess = []
    numGuesses = 1
    prv.innerHTML = ""
    atm.innerHTML = `${11 - numGuesses}`;
    inp.removeAttribute('disabled',"")
    rsl.removeChild(p)
    msg.innerHTML= ""
    playing = true
  })
}


if(playing){

  sub.addEventListener("click", (e) => {
    e.preventDefault()
    const guess = parseInt(inp.value)
    console.log(guess)
    validateGuess(guess)
  });

}


