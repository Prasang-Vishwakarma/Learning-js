
// Based on (switch case)

// const buttons = document.querySelectorAll('.button');  //select class button through queryselectorAll
// const body = document.querySelector('body');  // select body 

// buttons.forEach(function (button) {     // creat loop on button
//   console.log(button);
//    button.addEventListener( 'click',function (e) {  // e is only name
//     console.log(e);
//     console.log(e.target); // . target means kis target se yah event aaya hai
//     switch(e.target.id){
//       case 'grey':
//          body.style.backgroundColor = e.target.id; 
//          break;
//       case 'white':
//         body.style.backgroundColor =e.target.id;
//         break;
//       case 'blue':
//          body.style.backgroundColor =e.target.id;
//          break;
        
//       case 'yellow':
//            body.style.backgroundColor =e.target.id;
//            break;
//       case 'red':
//              body.style.backgroundColor = e.target.id;
//              break;
//     }
    
//   });
 
  
// });



//  based on (if condition)

const buttons = document.querySelectorAll('.button');  //select class button through queryselectorAll
const body = document.querySelector('body');  // select body 

buttons.forEach(function (button) {     // creat loop on button
  console.log(button);
   button.addEventListener( 'click',function (e) {  // e is only name
    console.log(e);
    console.log(e.target); // . target means kis target se yah event aaya hai
    if (e.target.id === 'grey') {  
      body.style.backgroundColor = e.target.id; // grey
    }
    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
    if(e.target.id === 'red'){
      body.style.backgroundColor = e.target.id;
    }
    
  });
 
  
});
       
