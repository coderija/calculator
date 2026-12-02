let firstNumber ='';
let operation = null;
let secondNumber = '';
let isShowingResult = false;

const numberButtons = document.querySelectorAll('[data-number]');
const display = document.getElementById('current');
const operationButtons = document.querySelectorAll('[data-operator]');
const equalButton = document.querySelector('[data-action="equals"]');
const clearButton = document.getElementById('clear');
const decimalButton = document.querySelector('[data-action= "decimal"]');
const deleteButton = document.querySelector('[data-action = "delete"]');
const historyDisplay = document.getElementById('history');

//event listeners
numberButtons.forEach((button)=> button.addEventListener('click',() => 
                appendDigit(button.textContent)));  
operationButtons.forEach((button) => button.addEventListener('click', ()=>
                chooseOperator(button.dataset.operator) ));
equalButton.addEventListener('click',calculate);
clearButton.addEventListener('click', clear);
decimalButton.addEventListener('click', appendPoint);
deleteButton.addEventListener('click', deleteDigit);

//basic math functions
function add(a,b){
    return a + b;
}

function subtract(a,b) {
    return a - b;
}

function multiply(a,b){
    return a * b;
}

function divide(a,b){
    return a / b;
}

//pick the right function for the operator.
function operate (operator,a, b){
    a = Number(a);
    b = Number(b);

    switch (operator) {
        case '+':
            return add(a,b)
        case '-':
            return subtract(a,b)
        case '*':
            return multiply(a,b)
        case '/':
            if (b === 0){
                return null
            } else return divide(a,b)
    
        default:
            return null;
    }
}
//a function that writes to the screen
function currentDisplay(num){
    if (num === 0){
        display.textContent = 0;
    } else{
        display.textContent = num;
    }
}

//add digit to a number & check if the there's a result on the screen
function appendDigit(aDigit) {
    if(isShowingResult === true){
        firstNumber = '';
        isShowingResult = false;
    }

    if(operation === null ){
        firstNumber = addToNumber(firstNumber, aDigit);
        currentDisplay(firstNumber);
    
    }
    
    else {
     secondNumber = addToNumber(secondNumber, aDigit);
     currentDisplay(secondNumber);
    }
    historyDisplay.textContent = `${firstNumber} ${operation} ${secondNumber}`;
  }
  //a helper to fix the multiple leading zeros
  function addToNumber(current, digit){
    if(current === '0'){
        return digit;
    }
    return current + digit;
  }

  //handle operators when clicked and operation chaining
function chooseOperator(op) {
    if(firstNumber=== ''){
        return;
    }
    if(operation !== null && secondNumber !==''){
        calculate();
        //check if the first number is valid
        if (firstNumber ===''){
            return;
        }
    }
    operation = op;
    isShowingResult = false;
    historyDisplay.textContent = `${firstNumber} ${operation}`;
  }
  
//a helper function to handle decimal button 
function addPoint(current) {
    if (current.includes('.')) {
        return current;
    }
    if (current === ''){
        return '0.';
    }
    return current += '.';
  }

  function appendPoint() {
    if (isShowingResult === true){
        firstNumber = '';
        isShowingResult = false;
    }
    if (operation === null){
        firstNumber = addPoint(firstNumber);
        currentDisplay(firstNumber);
    }
    else {
        secondNumber = addPoint(secondNumber);
        currentDisplay(secondNumber);
    }
    }

//handle equal button 
function calculate(){
    if (firstNumber !== '' && operation !== null && secondNumber !==''){
        const result = operate(operation, firstNumber, secondNumber);
        if (result === null){
            currentDisplay('Error');

            firstNumber ='';
            operation = null;
            secondNumber = '';
            return;
        }
        
        historyDisplay.textContent = `${firstNumber} ${operation} ${secondNumber}`;

        const roundedResults = roundResults(result);
        currentDisplay(roundedResults);
        firstNumber = String(result);
        operation = null;
        secondNumber = '';
        isShowingResult = true;
    }

}
//clear numbers and operations
function clear(){
    currentDisplay(0);
    firstNumber = '';
    operation = null;
    secondNumber = '';
    isShowingResult = false;
    historyDisplay.textContent ='';
}

function deleteDigit(){
    if(isShowingResult === true ||(operation!== null && secondNumber ==='')){
        return;
    }
    if (operation === null){
        firstNumber = firstNumber.slice(0, -1);
        currentDisplay(firstNumber);
    }
    else{
        secondNumber = secondNumber.slice(0, -1);
        currentDisplay(secondNumber);
    }
}

//round results to 3 decimals
function roundResults(num){
    return Math.round(num * 1000)/1000;

}

