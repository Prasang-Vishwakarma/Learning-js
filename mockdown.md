# Project link 
## click here learning for html  Dom in javaScript
[Click here](https://www.w3schools.com/js/js_htmldom_elements.asp)
## project 1 
### bgcolor changer
```javascript
const buttons = document.querySelectorAll('.button');  //select class button through queryselectorAll
const body = document.querySelector('body');  // select body 

buttons.forEach(function (button) {     // creat loop on button
  console.log(button);
   button.addEventListener( 'click',function (e) {  // e is only name
    console.log(e);
    console.log(e.target); // . target means kis target se yah event aaya hai
    if (e.target.id === 'grey') {  
      body.style.backgroundColor = e.target.id; // grey
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    if(e.target.id === 'red'){
      body.style.backgroundColor = e.target.id;
    }
    
  }); 
});

```
## project 2
### BMI calculator

```javascript
const form = document.querySelector('form');
// this usecase will give you empty
//  const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function (e) {
  e.preventDefault(); // jo bhi default action hai vo pahale 1 minute ke liye roko kahi bhi sumbit mat karo 

  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);
  const results = document.querySelector('#results');

  if (height === '' || height < 0 || isNaN(height)) {   // isNaN means not a number
    results.innerHTML = `Please give a valid height ${height}`;
  } else if (weight === '' || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //show the result
    results.innerHTML = `<span>${bmi}</span><br>`;

    if (bmi < 18.6) {
      console.log("Under Weight"); 
       results.innerHTML += ` - Under Weight `;
    }
    else if( 18.6 <= bmi && bmi < 24.9){
      console.log("Normal range");
       results.innerHTML += ` - Normal range`;
    }
    else {
      console.log("Over weight");
       results.innerHTML += ` - Over weight`;
    }
  }
 
});

```
## project 3
### Local Time

```javascript
  const clock = document.getElementById('clock');
// const clock = document.querySelector('#clock')
 

setInterval(function () {   
  let date = new Date();    // date object
  // console.log(date.toLocaleTimeString());
  clock.innerHTML = date.toLocaleTimeString();
 
}, 1000);

```
## project 4

###  Guess a Number

``` javascript
 let randomNumber = parseInt(Math.random() * 100 + 1);

    const submit = document.querySelector('#subt');
    const userIntput = document.querySelector('#guessField');
    const guessSlot = document.querySelector('.guesses');
    const remaining = document.querySelector('.lastResult');
    const lowOrHi = document.querySelector('.lowOrHi');
    const startOver = document.querySelector('.resultParas');

    const p = document.createElement('p')
    let prevGuess = []  // array sumbit store value
    let numGuess = 1  // how many attempt are do

    let playGame = true;

    if (playGame) {
      submit.addEventListener('click', function (e) {
        e.preventDefault()
        const guess = parseInt(userIntput.value)
        console.log(guess);
        validateGuess(guess)

      });

    }

    // validation function
    function validateGuess(guess) {
      if (isNaN(guess)) {
        alert('Please enter valid number');
      }
      else if (guess < 1) {
        alert('Please enter a valid number');
      }
      else if (guess > 100) {
        alert('Please enter a number less than 100');
      }
      else {
        prevGuess.push(guess)
        if (numGuess === 11) {
          displayGUess(guess)
          displayMessage(`Game Over , Random number was ${randomNumber}`)
          endGame()
        }
        else {
          displayGUess(guess)
          checkGuess(guess)

        }

      }
    }

    // checkguess random value ke equal hai lower or high

    function checkGuess(guess) {
      if (guess === randomNumber) {     //guess is the (user input) and randomNumber is the ( generating randomly no).
        displayMessage(`You guessed  it right`)
        endGame()
      }
      else if (guess < randomNumber) {
       displayMessage(`Number is  Too low`)
       
      }
        else if (guess > randomNumber) {
       displayMessage(`Nummber is Too High`)
        
      }
    }

    function displayGUess(guess) {
      userIntput.value = ''
      guessSlot.innerHTML +=  `${guess}   ,   `;
      numGuess ++;
      remaining.innerHTML = `${11 - numGuess}`
   }

    function displayMessage(message) {   // print guess 
      lowOrHi.innerHTML=`<h3>${message}</h3>`;

    }

    function endGame(guess) {
      userIntput.value='';      // clean user input
      userIntput.setAttribute('disabled',''); // aur value add nhi kar paye user
      p.classList.add('button');
      p.innerHTML=`<h2 id="newGame"> Start new Game</h2>`;
      startOver.appendChild(p);
      playGame = false;
      newGame();

    }

    function newGame(guess) {
     const newGameButton =  document.querySelector('#newGame');
     newGameButton.addEventListener('click', function(e){
      randomNumber = parseInt(Math.random() * 100 + 1);
      prevGuess = []
      numGuess = 1
      guessSlot.innerHTML = '';
      remaining.innerHTML = `${ 11 - numGuess}`; 
      userIntput.removeAttribute('disabled');
      startOver.removeChild(p);
      playGame = true;

     })

     }

    
```
## project 5
### random background

``` javascript 
const randomColor = function () {
        const hex="0123456789ABCDEF"; // it is hex value
        let color = "#"; 
        for(let i=0 ; i<6 ; i++){
           color += hex[Math.floor(Math.random() * 16)];
          }
        return color;
    };
    
     // start button
    let intervalId;
    const startChangingColor= function () {
        if(intervalId == null){ // agar intervalId hai hi Nhi To
        intervalId = setInterval(changeBgColor,1000);   // har 1 second me background color change karaiye 
        }     
    
    function changeBgColor(){     
         document.body.style.backgroundColor = randomColor();
        }
    };

    //    stop button
    const stopChangingColor = function (){
        clearInterval(intervalId);
        intervalId = null;  // flashout 
    };

    document.querySelector('#start').addEventListener('click',startChangingColor);
     document.querySelector('#stop').addEventListener('click',stopChangingColor);



```
## project 6
### keycode table

``` javascript 
const insert = document.getElementById('insert'); 

    window.addEventListener('keydown', (e) => {
        insert.innerHTML= `
        <div class = 'color'>
            <table>
                <tr>
                    <th>Key</th>
                    <th>Keycode</th>
                    <th>Code</th>
                </tr>
                <tr>
                    <td>${e.key === " "? "space" : e.key}</td>
                    <td>${e.keyCode}</td>
                    <td>${e.code}</td>
                </tr>
                </table>
            </div>
        `
    })
