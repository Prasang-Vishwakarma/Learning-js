// let foo = 42; // foo is now a number
// foo = "bar"; // foo is now a string
// foo = true; // foo is now a boolean
// console.log(foo)

//************ STACK AND HEAP MEMORY IN JAVA SCRIPT ******************

let myName="prasangvishwakarma"
 
let anothername=myName
anothername="1828"
// console.log(anothername);

let userOne={
    email:"smjdn@jjrh",
    id:"usetdb"

};

 let userTwo = userOne

 userTwo.email="hjdhdhd@jh"
//  console.log(userOne);

//   console.log(userTwo);

  //**********  String in js  ***********
 
  const name="prasang"
  const repoCount=50;
//   console.log(name + repoCount + "Value");

//   String Interpolation

   console.log(`Hello my name is ${name} and my repo count is ${repoCount} `);


   const gameName=new String('prasang-hc')
// ******** String Method*****
   console.log(gameName[0]);
   console.log(gameName.__proto__);


   console.log(gameName.length);
   console.log(gameName.toUpperCase());
   console.log(gameName.charAt(2));
   console.log(gameName.indexOf('s'));

   const newString= gameName.substring(0,4)
   console.log(newString);
   
   
   //**********slice()method******* 

   const anotherString= gameName.slice(-7,4)
   console.log(anotherString);

   
   
   // **** trim() method in use string (remove space)  *******

   const newStringOne= "     prasang    "
   console.log(newStringOne);
   console.log(newStringOne.trim());

// ***********replce()method ***********

   const url =  "https://prasang.com/prasang%34vishwa"
   console.log(url.replace('%34','-'))
   

   
   






 
