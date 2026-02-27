// Map in  loop javascript

const map =new Map()
map.set('IN',"India");
map.set('USA',"United State Of America")
map.set('fr',"France");
map.set('IN',"India");

// console.log(map);

  /* output is:
     Map(3) {
  'IN' => 'India',
  'USA' => 'United State Of America',
  'fr' => 'France'
  }*/

  //delet method in Map
  map.delete('IN',"India");
//  console.log(map);


for (const key of map)
{
    // console.log(key);
}   
  /* output  is:
[ 'IN', 'India' ]
[ 'USA', 'United State Of America' ]
[ 'fr', 'France' ]*/


for(const [key,value] of map){
    // console.log(key,':-', value);
}  
/* output is:- 
IN :- India
USA :- United State Of America
fr :- France
*/


// const myObject=
// {
//     'game1':'NFS',
//      'gaem2':'spiderman'
// }
// for(const [key,value] of myObject){
//   /  //  console.log(key,':-', value);
// }  


/*const fruit=new Map()

fruit.set("apple",500);
fruit.set("Banana",60);
fruit.set("Orange",100);
let numb = fruit.get("apple");
let b = fruit.get("Banana");
console.table(numb);
console.log(b);
*/

const myObject={
    js:"javascript",
    cpp:"c++",
    rb:"ruby",
    swift:"swift by apple"
} 
for(const key in myObject)
{
    // console.log(`${key} shortcut is for ${myObject[key]}`);

    // output is :-
    /*js shortcut is for javascript
cpp shortcut is for c++
rb shortcut is for ruby
swift shortcut is for swift by apple*/

}



const programing =["js","rb","py","java","cpp"]
for (const key in programing){
    // console.log(key);//output is :-
/*
0
1
2
3
4*/


// console.log(programing[key]);
 /*
 js
rb
py
java
cpp
*/
}


//forEcah:The forEach() method invokes a callback for each key/value pair in a map:

const coding=["js","ruby","java","python","Cpp"]

//**************    first  */

// coding.forEach(function(val) {
    // console.log(val);
/*
js
ruby
java
python
Cpp
*/
// })


//second
// coding.forEach((items)=>{
//     console.log(items);
// })


// thirds
function printMe(item){
    // console.log(item);

}
// coding.forEach(printMe)


coding.forEach((item,index,arr)=>
 {
    // console.log(item,index,arr) ;
    //output is :-
    /*
    js 0 [ 'js', 'ruby', 'java', 'python', 'Cpp' ]
ruby 1 [ 'js', 'ruby', 'java', 'python', 'Cpp' ]
java 2 [ 'js', 'ruby', 'java', 'python', 'Cpp' ]
python 3 [ 'js', 'ruby', 'java', 'python', 'Cpp' ]
Cpp 4 [ 'js', 'ruby', 'java', 'python', 'Cpp' ]
*/
 })



// In array build many  Object.
 
//  const details=[
//     {
//         name:"prasang",
//         age:90
//     },
//     {
//        name:"mohan",
//        cast:"badai"
//     },
//     {
//         name:"javascript",
//         sortName:"js"
//     }
//  ]
//  details.forEach((items)=>{
//     console.log(items.name);
    
//  })


