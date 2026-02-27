// **************** slice ,splice ******
const myArr = [1, 2, 3, 4, 5]
//slice
// console.log("A",myArr);//main array
const myn1=myArr.slice(1,3)
// console.log(myn1);
//  console.log("B",myArr); //main array

//  splice 

const myn2=myArr.splice(0,3)
//  console.log(myn2);
//  console.log("C",myArr);//main array


let rows=["mohan","shan","dophar"]
rows.push("hi");
let pushed=rows.push()
// console.log( pushed);

let poped=rows.pop()
// console.log(poped);

//  console.log(rows);


const month=["january","febuary","March","may","jun","july"];
month.splice(0,1)
//  console.log(month)
month.splice(2,0,"hello")
//  console.log(month);


    
const user={
    email:'abfuhjwhrf@kjnkjf',
    book:'bujgufu'
}
user.map()