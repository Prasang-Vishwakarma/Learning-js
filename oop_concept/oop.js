// ****Object -> Collection of properties and methods
// ****why use OOP
// ***Parts of OOP -> Object literal
// -Constructor function 
// -Prototype
// -Classes
// Instances (new, this)

// ***** 4 pillars

// Abstraction 
// Encapsulation
// Inheritance
// Polymorphism

const user = {
    username:"tushar",
    logincount:8,
    signedIN:true,

    getUserDetails: function(){
        // console.log("Got user details from database");
        //console.log(`Username: ${this.username}`);   // 
        //  console.log(this);
      }
}
// console.log(user.username);
// console.log(user.getUserDetails());
// console.log(this);

// constructor function:
  
  function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    return this
  }    
 const userOne = new User("prasang", 11, true) ; // constructor function ek new instance deta hai  , new keyword use karne par empty object create hota hai 
 const userTwo = new  User("tushar",12,false);
 console.log(userOne);
 console.log(userTwo);
 








