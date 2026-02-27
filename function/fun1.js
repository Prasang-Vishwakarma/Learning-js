
 function loggedIn(a, b) {
    return a + b;
 }

 // console.log(loggedIn(4, 5)); // Output: 9

 // ************
 function sayMyName(){
    // console.log("h");
    // console.log("hello");    

 }

 // **********
 function addTwoNumber(num1,num2){
    return num1+num2;
    
}
const result=addTwoNumber(9,5);
// console.log("result",result);

//********** */

function loginUserName(userName){

    return `${userName} just logged in`

}
// console.log(loginUserName("prasang"))

// ************

function loginUserMessage(userName){
    if(userName===undefined)
    {
        // console.log("Please enter a User Name")
        return
    }
    return `${userName} just logged in`
}
// console.log(loginUserMessage());


// ********** output is 200 first number 
function calculateCartPrice(num1){
     return num1
}
//  console.log(calculateCartPrice(200,300,500));


 //through three dot contain all number  output is [200,300,500]
function calculateCartPrice(...num1){ // in (...) is rest operator
     return num1
 }
//  console.log(calculateCartPrice(200,300,500));

//  ********
function calculateCartPrice(val1,val2,...num1){
    return num1
}
// console.log(calculateCartPrice(200,300,400,500,2000));//output [400,500,2000]



// use object in function 
 
const User={
    username:"mohan",
    age:19
};
function handleObject(anyobject){
    // console.log(`username is ${anyobject.username} and age is ${anyobject.age}`);
    
}
handleObject(User)

// use with array

const myNewArray=[200,300,400]
function returnSecondvalue(getArray){
    return getArray[2]

}
// console.log(returnSecondvalue(myNewArray));
console.log(returnSecondvalue([200, 300, 900, 500]));









