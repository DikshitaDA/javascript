 const user={
    username:"hitesh",
    price:999,


    //this is used for accessing current context
    welcomeMessage:function(){
        console.log(`${this.username}, welcome to website`);
        // console.log(this)//if we username without this then we will get error as username is not defined
    }
 }

//  user.welcomeMessage()
 //within arrow functions we won't have 'this'.
 user.username="Pradeep"
//  user.welcomeMessage()

// console.log(this)




// function chai(){
//     let username="hitesh"
//     console.log(username); //'this',won't work in function.
// }
// chai();//hitesh




// const chai=function(){
//     let username="hitesh"
//     console.log(this.username)//{}
// }
// chai();


// const chai=()=>{
//     let username="hitesh"
//     console.log(this)
// }
// chai() //{}




//arrow function :

// const addTwo=(num1,num2)=>{
//     return num1+num2
// } 


// console.log(addTwo(7,5))//12


// const addTwo=(num1,num2)=>num1+num2 //implicit return function ,with paranthesis or without pranthesis or without curly braces.
// console.log(addTwo(7,4)) //11


//to return an object using array function,we have to enclose it within paranthesis.


const addTwo=(num1,num2)=>({username:"hitesh"})
console.log(addTwo())  //{ username: 'hitesh' }