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

function getOperation(e){
  if(operation != undefined){
    previousvalue = calculate(previousvalue, currentValue, operation);
    display.value = previousvalue;
 
  }
  else{
    previousvalue = currentValue;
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
}


buttons.forEach((button)=>{
  if (button.className === "num"){
    button.addEventListener("click", getInput);
  }

  if (button.className === "operation"){
    button.addEventListener("click", getOperation);
  }

  if (button.className === "equal"){
    button.addEventListener("click", handleEqual);
  }
  
})
