

//genera un numero random
function generateRandomNumber(min,max){
    return Math.floor(Math.random()* (max - min + 1))+
    min
}

//genera un array di numeri random
function generateNumbersToGuess(howMany,min,max){
    const numbersToGuess = []
    while (numbersToGuess.length < howMany){
        const randNumber = generateRandomNumber (min, max)
        if (!numbersToGuess.includes(randNumber)){
            numbersToGuess.push(randNumber)
        }
   }
   return numbersToGuess
}

function startCountdown(countdownEl, instructionsEl, numbersListEl, answersFormEl){
    console.log('counter',limit)
    limit--
    if(limit === 0){
        console.log('limit reached')
        clearInterval(intervalId)
        numbersListEl.classList.add('d-none')
        answersFormEl.classList.remove('d-none')
    }
    console.log(limit)
    countdownEl.innerHTML = limit
}

function handleSubmit(event){
    event.preventDefault()
      console.log(numbersToGuess);
  const inputElements = document.querySelectorAll('#answers-form input')
  console.log(inputElements);

  const guessedNumbers = []

  for (let i = 0; i < inputElements.length; i++) {
    const element = inputElements[i];
    const guessNumb = Number(element.value)

    if (numbersToGuess.includes(guessNumb)) {
      guessedNumbers.push(guessNumb)
    }
  }
  const resultEl = document.getElementById('result')
  resultEl.innerHTML = `Hai indovinato ${guessedNumbers.length} numeri: ${guessedNumbers.join(', ')}`
}       
