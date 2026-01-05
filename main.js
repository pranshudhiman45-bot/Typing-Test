const quoteApi = 'https://dummyjson.com/quotes/random'
const quoteSection = document.querySelector('.quote')
const userInput = document.querySelector('#quote-input')

let quote = ''
let time = 60
let timer = null
let mistakes = 0

const renderNewquote = async () => {
  const response = await fetch(quoteApi)
  let data = await response.json()
  quote = data.quote

  let arr = quote.split('').map(value => {
    return `<span class="quote-chars">${value}</span>`
  })

  quoteSection.innerHTML = arr.join('');
}

const startButton = () => {
  mistakes = 0
  clearInterval(timer)
  timeReduce()

  userInput.value = ''
  userInput.disabled = false

  document.querySelector('.mistakes').innerHTML = 0
  document.querySelector('.start-button').style.display = 'none'
  document.querySelector('.stop-button').style.display = 'block'
}

userInput.addEventListener('input', () => {
  let quoteChars = Array.from(document.querySelectorAll('.quote-chars'))
  let userInputChars = userInput.value.split('')

  quoteChars.forEach((char, index) => {
    if (userInputChars[index] == null) {
      char.classList.remove('success', 'fail')
    } 
    else if (char.innerText === userInputChars[index]) {
      char.classList.add('success')
      char.classList.remove('fail')
    } 
    else {
      if (!char.classList.contains('fail')) {
        mistakes++
        document.querySelector('.mistakes').innerHTML = mistakes
      }
      char.classList.add('fail')
      char.classList.remove('success')
    }
  })

  let check = quoteChars.every(element =>
    element.classList.contains('success')
  )

  if (check) {
    displayResult()
  }
})

function displayResult () {
  clearInterval(timer)
  userInput.disabled = true

  document.querySelector('.result').style.display = "block"
  document.querySelector('.stop-button').style.display = "none"

  let timeTaken = 1
  if (time != 0) {
    timeTaken = (60 - time) / 60
  }

  document.querySelector('.type-speed').innerText =
    (userInput.value.length / 5 / timeTaken).toFixed(2) + " WPM"

  document.querySelector('.accuracy').innerText =
    Math.round(
      ((userInput.value.length - mistakes) / userInput.value.length) * 100
    ) + "%"
}

function updateTimer () {
  if (time == 0) {
    displayResult()
  } else {
    document.querySelector('.timer').innerHTML = --time + "s"
  }
}

const timeReduce = () => {
  time = 60
  timer = setInterval(updateTimer, 1000)
}

window.onload = () => {
  userInput.value = ''
  userInput.disabled = true

  document.querySelector('.start-button').style.display = 'block'
  document.querySelector('.stop-button').style.display = 'none'

  renderNewquote()
}