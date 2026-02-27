
 //object literals
 const JsUser={
    name:"prasang",
    age:19,
    location:"lucknow",
    email:"jajsm7532@gmail.com",
    isloggedIn:false,
    lastLoginDays:["monday","tuesday"]
};
// console.log(JsUser.email);
// console.log(JsUser["email"]);

JsUser.email="tufrfhy@fghj.com"
// console.log(JsUser.email);
Object.freeze(JsUser)
JsUser.email="tufrfhjhgfuyg@hj.com"
// console.log(JsUser);




//object singleton

// const tinderUser=new Object()

// console.log(tinderUser);

 const tinderUser={}
 tinderUser.id="5552"
 tinderUser.name="kkuk",
 tinderUser.isloggedIn=false

 console.log(tinderUser);
 

