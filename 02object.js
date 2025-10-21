//singleton

//object literals

//we can also create object through the method =>  Object.create

const mySym=Symbol("key1")

const JsUser= {
    name:"Pradeep_Acharya",
    "full name":"Pradeep Prakash Acharya",
    ["mySym"]:"mykey1",
    age:28,
    location:"Pune",
    isLoggedIn : false,
    lastLoginDays:["Saturday"]
} //object => keys:values

// console.log(JsUser.location)  //it's not a correct method

// console.log(JsUser["location"])

// console.log(JsUser.full name) //cannot access

// console.log(JsUser["full name"]) //Pradeep Prakash Acharya
// console.log(JsUser["location"]) //Pune
// console.log( typeof JsUser.mySym)

//use it as a symbol bracket the mySym,otherwise it will be of string type

// console.log(JsUser.age)
// console.log(JsUser["full name"])
// console.log(JsUser["mySym"]) //mykey1
// console.log(100)
//put it within double quotes,otherwise it will give 'undefined' as output

// console.log( typeof JsUser.mySym)

JsUser.greeting=function(){
    console.log("Hello JS user")
}
JsUser.greeting1=function(){
    console.log(`Hello JS user,${this.name}`); //to refer to already existing object,use 'this.'
}
console.log(JsUser.greeting())
console.log(JsUser.greeting1())

//Hello JS user
// undefined
// Hello JS user,Pradeep_Acharya
// undefined