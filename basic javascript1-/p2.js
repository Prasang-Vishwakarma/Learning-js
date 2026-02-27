//Datatype Conversion

                 // https://tc39.es/ecma262/multipage/abstract-operations.html#sec-type-conversion
let score =true;
// console.log(typeof score);
// console.log(typeof(score));

//conversion

let valueInNumber = Number(score)
// console.log(typeof valueInNumber );

// console.log(valueInNumber);

//"33"=>33
// "33abc"=>NaN
// true=>1; false=>0

let isLoggedIn =""
let booleanIsLoggedIn = Boolean(isLoggedIn)
// console.log(booleanIsLoggedIn);

// 1=>true; 0=>false
// "" => false
// "hitesh" =>true

let someNumber = 33
let stringNumber = String(someNumber);
// console.log(stringNumber);
// console.log( typeof stringNumber );


// ****************************************** Operation *********************************************

// ex-
      //2+2=4

let value=3
let negvalue = -value
// console.log(negvalue);

// console.log(4/2);
// console.log(4%2);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + 2 + 2);
// console.log(1 + 2 + "2");

// console.log((3 + 4) *5 % 2);

// console.log(true)
// console.log(+true)
// console.log(+"");

let num1, num2, num3

num1 = num2 = num3 = 2 + 2

let gameCounter = 100
--gameCounter;      // operator
console.log(gameCounter);
