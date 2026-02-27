// **************************** Data type Summary for interview perspective ********

/*1.primitive :- String
                  BigInt
                  Number
                  Boolean
                  Null
                  Undefined
                  Symbol-: kisi bhi value ko unique banane ke liye use karte hai*/



const score=100 //Number
const scoreValue=100.3 

const isLoggedIn=false //boolean

const outsideTemp=null //Null
let userEmail;     // Undefined

const id =Symbol('123') // Symbol
const anotherId =Symbol('123')

// console.log(id === anotherId)

const bigNumber = 5454649585825841814705471n; //BigInt
// console.log(typeof bigNumber);




 
/* 2.Reference(non primitive) :- Array
                                 Object
                                 Function*/


const hero =["hi","hello","bye"];//Array


let obj={
    name:"mohan",            //Object
    id:4744,
};

 const myfuction = function(){   // Function
    console.log("hello world");
 }
    return myfuction();
 

    // https://262.ecma-international.org/5.1/#sec-11.4.3