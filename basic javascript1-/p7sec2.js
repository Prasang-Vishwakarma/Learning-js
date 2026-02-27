// ***** Array *****
const myArr = [1, 2, 3, 4, 5]
const myHeros = ["shaktiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr[0]);

//************************************************
// myArr.push(7)
// myArr.push(8)
// myArr.pop()
//console.log(myArr);


myArr.unshift(9) // add in forword inside the array
// console.log(myArr);
myArr.shift() // shift the first number in array and print all number
// console.log(myArr);

//****************************************************************** */
// console.log(myArr.includes(7)); // this method check in array 7 are include  are not that given output in boolean type(true and false). 

//console.log(myArr.indexOf(9));
/* when in this method number are exist in array then given index of no.
                                " and when number are not exist in array then given -1." */


  //*********************************** */                              

const newArr = myArr.join() // this method print value in string data type 

//  console.log(typeof myArr); // typeof object
//  console.log(typeof newArr);// typeof String


// **************** slice ,splice ******************************************************

//slice
// console.log("A", myArr);//main array
const myn1 = myArr.slice(1, 3)
// console.log(myn1);
// console.log("B", myArr); //main array

// splice 

const myn2 = myArr.splice(0, 3)
// console.log(myn2);
// console.log("C", myArr); //main array


// console.log(Array.isArray("prasang","jguygui","uittuit"));
// console.log(Array.from("prasang"));

let m=10;
// console.log(m--);

// console.log(m);

// ********* Array part 2 *****
const marvel_heros=["Thor","Ironman","spiderman"]
const dc_heros=["superman","flash","batman"]
//**** */
// marvel_heros.push(dc_heros)
// console.log(marvel_heros);

    //****** 
// const allHeros=marvel_heros.concat(dc_heros); //when use concat comment in push method.
// console.log(allHeros);

const all_new_heros=[...marvel_heros, ...dc_heros]
//console.log(all_new_heros);


const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array = another_array.flat(Infinity)
// console.log(real_another_array);

console.log(Array.isArray("Hitesh"));
console.log(Array.from("Hitesh"));
console.log(Array.from({name: "hitesh"}));

let score1=100
let score2=200
let score3=300

console.log(Array.of(score1, score2,score3));




































