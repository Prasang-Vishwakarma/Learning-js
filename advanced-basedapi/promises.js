
// < promise >
//             The promise object represents the eventual completion for failure of an asynchronous operation and its resulting value. 
       
//  A promise is in one of these states ->
//             .pending :  initial state,neither fullfilled nor rejected.
//             .fulfiled: meaning that the operation was completed successfuly.
//             .rejected: meaning that the operation failed. 



// example -> fetch('https//somthing.com')  
//              .then  -> it use for response.
//              .catch->  it use for error.
//              .finally->it always be executed
  

// 1
const promiseOne = new Promise(function(resolve, reject){
    // Do an async task
    // DB calls , cryptography , network
    setTimeout(function(){
        console.log('Async task is complete');
        resolve()   //  resolve is directly connect to from .then 
     }, 1000)
})
promiseOne.then(function(){
    console.log("Promise consumed");
    })


    // 2
 new Promise(function(resolve, reject){    // without using variables
    setTimeout(function(){
        console.log("Async task 2");
        resolve()
     }, 1000)
}).then(function(){
    console.log("Async 2 resolve");    
})


// 3

const promiseThree = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"Chai",email:"chai@eaxample.com"})  // data as a object.
    },1000)
})
promiseThree.then(function(user){                  // call object through the user parameter 
     console.log(user);
     
})

// 4
const promiseFour = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if (! error) {
            resolve({username:"hitesh",password:"123"})
            
        }
        else{
            reject('ERROR: something went wrong')
        }
        
    },1000)
})

promiseFour.then((user) => {
    console.log(user);
    return user.username
}).then((username)=>{
    console.log(username);
    
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The promise is either resolved or rejected"))


// 5
const promiseFive =  new Promise(function(resolve,reject){
    setTimeout(function(){
          let error = false
        if (! error) {
            resolve({username:"javascript",password:"123"})
            
        }
        else{
            reject('ERROR: Js went wrong')
        }
        
    },1000)

    })
    async function consumePromiseFive(){  // ye thodi der wait karta hai kaam hone ka agar O ho jata hai tabhi aage badta hai nhi to error de deta h.
                                                //ex-> agar databse connect hua tabhi aage badega nhi o error de dega.
        try {
         const response = await promiseFive
        console.log(response);
            
        } catch (error) {
            
            console.log(error);
            
        }
    } 
    consumePromiseFive();

    // async function getAllUsers() {
    //     try{
    //         const response = await fetch('https://jsonplaceholder.typicode.com/users')
    //         const data =  await response.json()
    //         console.log(data);
            
    //     }
    //     catch(error){
    //         console.log("Error:",error);
            
    //     }
        
    // }
    // getAllUsers()
        
    
fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
   
    
}) .then((data)=>{
    console.log(data);
    
})

.catch((error)=>{
    console.log(error);
    
})
    



