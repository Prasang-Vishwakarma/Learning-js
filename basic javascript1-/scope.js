if(true){
    let a=10;
    var b=20;
    const c=30;
}
// console.log(a);
// console.log(b);
// console.log(c);


// 1. Global Scope:

                  // A variable declared outside any function or block is in the global scope.
                  // Accessible from anywhere in the code.

let name = "Prasang"; // Global variable

function greet() {
  // console.log("Hello " + name); // Accessible here
}

greet();
// console.log(name); // Accessible here too

// 2. Function Scope (Local Scope):

                  // Variables declared inside a function are only accessible inside that function.
                  // Each function creates its own scope.

function test() {
  let x = 10;  // Local scope
  // console.log(x); // Works
}

test();
// console.log(x); // ❌ Error (not accessible outside)

// 3. Block Scope (ES6: let & const):

                    // Variables declared with let or const inside { } (block) are only accessible inside that block.
                    // var does not have block scope (only function or global).

if (true) {
  let a = 100;
  const b = 200;
  var c = 300; // var is not block-scoped
  // console.log(a, b, c); // ✅ Accessible
}

// console.log(c); // ✅ Accessible (var leaks out)
// console.log(a); //  Error
// console.log(b); //  Error

// 4. Lexical Scope (Closures):
            // This is the basis of closures in JS.
            // Functions can access variables from their parent function’s scope, even after the parent has finished execution.

function outer() {
  let outerVar = "I am outside!";

  function inner() {
    // console.log(outerVar); // Inner function can access parent scope
  }

  return inner;
}

let fn = outer();
fn();     // "I am outside!"

if(true){
  const username = "hitesh"
  if(username === "hitesh")
    {
    const website = "youtube"
    console.log(username + website);
  }
  // console.log(website);

}
// console.log(username);









 

