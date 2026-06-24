let buttonStart = document.querySelector(`#button-start`);
let buttonPause = document.querySelector(`#button-pause`);
let buttonReset = document.querySelector(`#button-reset`);
let counterDisplay = document.querySelector(`#number-display`);
let inputValue = document.querySelector(`#time-input`);

let countdown;
let counter;
let remainingSeconds = 0;

buttonStart.addEventListener(`click`, () => {
    counterDisplay.classList.remove(`blink`);
    buttonStart.innerHTML = `Avvia`;

    clearInterval(countdown);
    counter = inputValue.value;

    if(remainingSeconds !== 0) {
        counter = remainingSeconds;
    }

    countdown = setInterval( () => {
        if (counter < 0) {
            clearInterval(countdown);
            counterDisplay.innerHTML = `Tempo Scaduto`;
        } else {
            counterDisplay.innerHTML = counter;
            counter --;
        }
    }, 1000)
});

buttonPause.addEventListener(`click`, () => {
    clearInterval(countdown);
    remainingSeconds = counter;

    buttonStart.innerHTML = `Riprendi`;
    counterDisplay.classList.add(`blink`);
});

buttonReset.addEventListener(`click`, () => {
    inputValue.value = ``;
    clearInterval(countdown);
    counterDisplay.innerHTML = ``;
})