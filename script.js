// let one = document.querySelector("#one");
// let two = document.querySelector("#two");
// let three = document.querySelector("#three");
// let four = document.querySelector("#four");
// let five = document.querySelector("#five");
// let six = document.querySelector("#six");
// let seven = document.querySelector("#seven");
// let eight = document.querySelector("#eight");
// let nine = document.querySelector("#nine");
// let zero = document.querySelector("#zero");

// let plus = document.querySelector("#plus");
// let min = document.querySelector("#min");
// let mul = document.querySelector("#mul");
// let div = document.querySelector("#div");

let numsArray = [one, two, three, four, five, six, seven, eight, nine, zero, plus, min, div, mul, mod];

let nums = document.querySelector("#nums");
let result = document.querySelector("#result");

let erase = document.querySelector("#erase");

let clr = document.querySelector("#clr");
let equals = document.querySelector("#equals");

let allArray = [one, two, three, four, five, six, seven, eight, nine, zero, plus, min, div, mul, mod, erase, clr, equals];

allArray.forEach((btn) => {
  btn.style.cursor = "pointer";
})

let operation = "";
operation.innerHTML = 0;

let dispNumber = (e) => {
  console.log(e.currentTarget.value);
  operation += e.currentTarget.value;
  operation.toString();
  nums.innerHTML = operation;
  console.log(
    `current operation string is: ${operation}, the type is ${typeof operation}`,
  );
  return operation;
};


numsArray.forEach((btn) => {
  btn.addEventListener("click", dispNumber)
})

// one.addEventListener("click", dispNumber);

// two.addEventListener("click", dispNumber);

// three.addEventListener("click", dispNumber);

// four.addEventListener("click", dispNumber);

// five.addEventListener("click", dispNumber);

// six.addEventListener("click", dispNumber);

// seven.addEventListener("click", dispNumber);

// eight.addEventListener("click", dispNumber);

// nine.addEventListener("click", dispNumber);

// zero.addEventListener("click", dispNumber);

// plus.addEventListener("click", dispNumber);

// min.addEventListener("click", dispNumber);

// div.addEventListener("click", dispNumber);

// mul.addEventListener("click", dispNumber);

// mod.addEventListener("click", dispNumber);

//evaluate the string
let evaluate = "";
result.innerHTML = 0;

let finalEval = (e) => {
  console.log(e.currentTarget.value);
  // alert(operation);
  evaluate = eval(operation);
  console.log(`the evaluation of the current operation string ${operation} is ${evaluate}`);
  result.innerHTML = evaluate;
  return evaluate;
};

equals.addEventListener("click", finalEval);

//To remove a string
erase.addEventListener("click", (e) => {
  console.log(e.currentTarget.value);
  operation = operation.slice(0, -1);
  nums.innerHTML = operation;
  console.log(
    `current operation string is: ${operation}, the type is ${typeof operation}`,
  );
});

//To clear the display
clr.addEventListener("click", (e) => {
  console.log(e.currentTarget.value);
  operation = "";
  evaluate = "";
  nums.innerHTML = null;
  result.innerHTML = 0;
  console.log(`cleared, current operating string is ${operation}`);
});
