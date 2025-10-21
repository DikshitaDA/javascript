//add two numbers

// function addTwoNumbers(number1,number2){ //parameters
//     console.log(number1+number2)
// } //Result: undefined


function addTwoNumbers(number1,number2){ //parameters
    // let result=number1+number2;
    // return result;
    // console.log("Hitesh");  //It will not be printed
    return number1+number2 //Result:10
 }  


// const result=addTwoNumbers(3,7) //arguments //10

// console.log("Result:",result)

// function loginUserMessage(username){
//     if(username===undefined){
//         console.log("Please enter a username");
//         return //this will stop here only

//     }
//     return `${username} just logged in`
// }

// console.log(loginUserMessage())




// function calculateCartPrice(...num1){    //rest operator
//     return num1
// }

// console.log(calculateCartPrice(200,700,800))       //[ 200, 700, 800 ] if you don't write ... then only the first number in the list get printed..

const user ={
    username:"Pradeep",
    price:199
}

// function handleObject(anyObject){
//     console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`)    //Username is Pradeep and price is 199
// }
// handleObject(user)



const myNewArray=[200,300,400,700];


function returnSecondArray(getArray){
    return getArray[3]
}

console.log(returnSecondArray([200,400,700,1000]))