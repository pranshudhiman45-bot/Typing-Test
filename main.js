// const quoteApi = 'https://dummyjson.com/quotes/random'
// const quoteSection = document.querySelector('.quote')
// const userInput = document.querySelector('#quote-input')

// let quote = ''
// let time = 60
// let timer = ''
// let mistakes = 0;


// const renderNewquote = async () => {
//   const response = await fetch(quoteApi)

//   let data = await response.json()
//   quote = data.quote
//   let arr = quote.split('').map(value => {
//     return `<span class="quote-chars">${value}</span>`
//   })

//   quoteSection.innerHTML = arr.join('')
// }
// const startButton = () => {
//   mistakes = 0
//   timer = '';
//   timeReduce()
//   userInput.disabled = false
//   document.querySelector('.start-button').style.display = 'none'
//   document.querySelector('.stop-button').style.display = 'block'
// }

// userInput.addEventListener('input', () => {
//   let quoteChars = document.querySelectorAll('.quote-chars')
//   quoteChars = Array.from(quoteChars)

//   let userInputChars = userInput.value.split('')
//   quoteChars.forEach((char, index) => {
//     if (char.innerText === userInputChars[index]) {
//       char.classList.add('success')
//     } else if (userInputChars[index] == null) {
//       if (char.classList.contains('success')) {
//         char.classList.remove('success')
//       } else {
//         char.classList.remove('fail')
//       }
//     }
//     else{
//       if(!char.classList.contains("fail")){
//         mistakes += 1;
//         char.classList.add("fail");
//         document.querySelector('.mistakes').innerHTML = mistakes;
//       }
//     }
//     let check = quoteChars.every(element =>{
//       return element.classList.contains("success");

//     });
//     if (check){
//     }
//       displayResult()
//     let displayResult = () => {
//       document.querySelector('.result').style.display = "block";
//       clearInterval(timer);
//       document.querySelector('.stop-button').style.display = "none";
//       userInput.disabled = true ;
//       let timeTaken = 1;
//       if (time != 0){
//         timeTaken = (60-time) / 100 ;
//       }
//       document.querySelector('.type-speed').innerText = (userInput.value.lenght/5/timeTaken).toFixed(2) + "type-speed";
//       document.querySelector('.accuracy').innerText = Math.round(((userInput.value.length - mistakes) / userInput.value.length)*100 )+ "%"; 

//     }
//   })
// });
// function updateTimer(){
//   if (time == 0){
//     displayResult()
//   }
//   else {
//     document.querySelector('.timer').innerHTML = --time + "s"

//   }
// }
// const timeReduce =() => {
//   time = 60;
//   timer = setInterval(updateTimer, 1000)
// }

// window.onload = () => {
//   userInput.value = ''
//   document.querySelector('.start-button').style.display = 'block'
//   document.querySelector('.stop-button').style.display = 'none'
//   userInput.disabled = true
//   renderNewquote()
// }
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

  quoteSection.innerHTML = arr.join('')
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