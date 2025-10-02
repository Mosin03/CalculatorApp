const buttons = document.querySelectorAll("button");
const display = document.querySelector("input");

let currentValue="";
let previousvalue;
let operation;

display.disabled = true;


function getInput(e){
  currentValue += e.target.value;
  display.value = currentValue;
}

function handleOperation(e){
  if(operation != undefined){
    previousvalue = calculate(previousvalue, currentValue, operation);
    display.value = previousvalue;
  
 
  }
  else{
    previousvalue = display.value;
  }
  

  operation = e.target.value;
  currentValue="";

}

function calculate(pre, curr, operation){
  pre = parseFloat(pre);
  curr = parseFloat(curr);

  switch (operation){
    case "+":
      return (pre + curr).toString();
    
    case "-":
      return (pre - curr).toString();
    
    case "*":
      return (pre * curr).toString();

    case "/":
      return (pre / curr).toString();
    
  }
}


function handleEqual(){
  let result = calculate(previousvalue, currentValue, operation);
  display.value = result;
  previousvalue = result;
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
  
})


