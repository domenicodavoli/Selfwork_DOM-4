const buttonStart = document.getElementById(`button-start`);
const buttonPause = document.getElementById(`button-pause`);
const buttonReset = document.getElementById(`button-reset`);
const counterDisplay = document.getElementById(`number-display`);
const inputValue = document.getElementById(`time-input`);

let countdown = null;
let counter = 0;
let isPaused = false;


buttonStart.addEventListener(`click`, () => {
    
    if (countdown !== null) return;
    
    if (!isPaused) {
        counter = Number(inputValue.value);
        counterDisplay.innerText = counter;
    }
    
    inputValue.value = "";
    
    counterDisplay.classList.remove(`blink`);
    buttonStart.innerText = `Avvia`;
    
    isPaused = false;
    
    countdown = setInterval(() => {
        counter = counter - 1 ;
        counterDisplay.innerText = counter;
        
        if (counter < 0) {
            clearInterval(countdown);
            counterDisplay.innerText = `Tempo scaduto!`
            counterDisplay.classList.add(`blink`);
            countdown = null;
        }
    }, 1000);
    
    
});

buttonPause.addEventListener(`click`, () => { 
    if (countdown !== null) {
        clearInterval(countdown);
        countdown = null;
        isPaused = true;
    }
    
    counterDisplay.classList.add(`blink`);

    buttonStart.innerText = `Riprendi`;
    
});

buttonReset.addEventListener(`click`, () => {
    clearInterval(countdown);

    countdown = null;
    counter = 0;
    isPaused = false;
    
    counterDisplay.classList.remove(`blink`);
    counterDisplay.innerText ="";
    inputValue.value = "";

});