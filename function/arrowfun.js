// This keyword **********
//    it is Current context .
   
   const user={
     name:"prasang",
     price:999,

     welcomeMessage:function(){
                //  console.log(`${this.name},welcome to website`);
                //  console.log(this);
      } 
   }
    // user. welcomeMessage()
    // user.name = "mohan"
    // user.welcomeMessage()
    // console.log(this);
   

    function one() 
    // {
    //     let username="prasang"
    //     console.log(this.username);
        
    // }
    // one()

    // const chai=function()
    {
        let name = "hitesh"
        // console.log(this.name);
    }
    // chai()


    // ************************************** Arrow function *********

    const two = () =>{
        let  username="shyam"
        // console.log(this);
    }
    // two()
       
    // const addTwo = (num1,num2) =>{
        // return num1 + num2

    // }
   
    // console.log( addTwo(5,8))

//***** */
 const addTwo =(num1,num2)=>num1+num2
  console.log(addTwo(3,4));
//******** */
  const addOne =(num1,num2)=>(num1+num2)
  console.log(addOne(5,4));
//************* */
  const addTwm = (num1,num2)=>({username:"mahesh"})
  console.log(addTwm(6,7));


