//****************  Number and Math**************

// *********Math******
// console.log(Math);
// console.log(Math.abs(-4)); // absulute value  means  -(minus) is change in +(positive)
// console.log(Math.round(0.4)); // round method is contain when 4.5 then its let the 5 and under the 0.5 like (0.4,0.3 etc) that is define 0
// console.log(Math.ceil(4.2)); //its contain celling value
// console.log(Math.floor(4.9)); // its contain floor value

// console.log(Math.min(4,5,7,8));
// console.log(Math.max(6,98,78,5));
// console.log(Math.random());
// console.log(Math.random()*10 +1);   //its generate random number in float so multiply by 10 in random no. and add 1 becouse not generate 0.093


const min=10
const max=20
// console.log(Math.floor(Math.random()*(max - min + 1)) + min);

//**************  Date  ********

let myDate=new Date()
// console.log(myDate);

// console.log(myDate.toString());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleString());
// console.log(myDate.toUTCString());


// let myCreatedDate=new Date(2025, 11, 10)
// console.log(myCreatedDate.toDateString());
let myCreatedDate=new Date("01-14-2025") 
let myTimeStamp=Date.now()
console.log(myTimeStamp);
console.log(myCreatedDate.getTime());




















