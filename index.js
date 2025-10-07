const buttons = document.querySelectorAll("button");
const display = document.querySelector("input");
const max_len = 10;

let currentValue="";
let previousvalue;
let operation;
let lastEnteredNumber;

display.disabled = true;


function reset(){
  currentValue = "";
  operation = null;
  previousvalue = null;
}


function getInput(e){
  if (currentValue.length === max_len){
    return;
  }
  currentValue += e.target.value;
  lastEnteredNumber = currentValue;
  display.value = currentValue;
}


function handleOperation(e){

  if(currentValue === "" && previousvalue == null){
    return;
  }

   if(operation != undefined && currentValue ===""){
    result = calculate(previousvalue, lastEnteredNumber, operation);
    display.value = result; 
    previousvalue = result;
    operation = e.target.value;
  }

  else if(operation != undefined){
    let result = calculate(previousvalue, currentValue, operation);
    if (result === "error"){
      display.value = "error";
      reset();
    }
    else{
      previousvalue = result;
      display.value = previousvalue;
      operation = e.target.value;
    }
  
  }
 
  else{
    previousvalue = display.value;
    operation = e.target.value;
  }
  

  currentValue="";

 

}


function calculate(pre, curr, operation){
  pre = parseFloat(pre);
  curr = parseFloat(curr);
  let result;

  switch (operation){
    case "+":
      result = (pre + curr);
      break;
    
    case "-":
      result = (pre - curr);
      break;
    
    case "*":
      result = (pre * curr);
      break;
    case "/":
      if (curr === 0){
        result = "error";
      }
      else{
        result = (pre / curr);
      }

    }
    
      
  if ( typeof result === "number" && result.toString().length > max_len){
      return result.toExponential(6).toString();
  }

  else{
       return result.toString();
  }
}


function handleEqual(){
  if (currentValue === ""){
    return;
  }
  let result = calculate(previousvalue, currentValue, operation);
  display.value = result;
  if (result === "error"){
    previousvalue = null;
  }
  else{
    previousvalue = result;
  }
  currentValue = "";
  operation = null;
}

function handleClear(){
    display.value = "0";
    currentValue = "";
    previousvalue = null;
    operation = null;
}

function handlePercent(){
  let percent = parseFloat(display.value)/100;
  display.value = percent;
  if (previousvalue != null){
    currentValue = percent;
  }
  else{
      previousvalue = percent;
  }

}

function handleSign(){
  let signedValue = (parseFloat(display.value) * -1);
  display.value = signedValue;
  if(previousvalue != null){
    currentValue = signedValue;
  }
  else{
    previousvalue = signedValue;
  }
}

function handlePeriod(){
  if (currentValue.includes(".")){
    return;
  }
  else if (currentValue != ""){
      currentValue += ".";
      display.value += ".";
    }
  
  else if(currentValue === ""){
    display.value = "";
    currentValue += ".";
    display.value += "."
  }
 
  }



buttons.forEach((button)=>{
  if (button.classList.contains("num")){
    button.addEventListener("click", getInput);
  }

  if (button.className === "operation"){
    button.addEventListener("click", handleOperation);
  }

  if (button.className === "equal"){
    button.addEventListener("click", handleEqual);
  }

  if (button.classList.contains("clear")){
    button.addEventListener("click", handleClear);
  }

  if (button.classList.contains("percent")){
    button.addEventListener("click", handlePercent);
  }

  if (button.classList.contains("sign")){
    button.addEventListener("click", handleSign);
  }

  if(button.classList.contains("period")){
    button.addEventListener("click", handlePeriod);
  }
  
})


