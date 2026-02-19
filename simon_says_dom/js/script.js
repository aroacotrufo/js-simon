/* Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui 
l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce. */

//seleziono gli elementi del DOM
const countdownEl = document.getElementById('countdown')
const instructionsEl = document.getElementById('instructions')
const numbersListEl = document.getElementById('numbers-list')
const answersFormEl = document.getElementById('answers-form')
console.log(countdownEl, instructionsEl, numbersListEl, answersFormEl);

//genera 5 numeri casuali tra 1 e 50
const numbersToGuess = generateNumbersToGuess(5, 1, 50)
console.log(numbersToGuess);

//stampo i numeri in pagina
numbersListEl.innerHTML = numbersToGuess


//avvio il countdown
let limit = 10
const intervalId = setInterval(function(){
    startCountdown(countdownEl, instructionsEl, numbersListEl, answersFormEl)
},1000)

answerFormEl.addEventListener('submit',handleSubmit)



