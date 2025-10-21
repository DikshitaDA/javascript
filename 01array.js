const myArr=[0,1,2,3,4,5]
const myHeros=["shaktiman","naagraj"]

const myArr2=new Array(1,2,3,4)

// console.log(myArr[4]); //4

//Array methods
// myArr.push(6) //pushes the vakue  6 in the array
// myArr.push(8)
// myArr.pop() //removes last value

// myArr.unshift(8) //shift he value to the 0th  index  //[ 8, 0, 1, 2, 3, 4, 5]
// myArr.shift() //[ 0, 1, 2, 3, 4, 5 ]

// console.log(myArr.includes(9)); //checks whether 9 is there or not
// console.log(myArr.indexOf(3)); //3
// console.log(myArr.indexOf(9)) //-1 because 9 is not there in the array

// console.log(typeof myArr) //object

// const newArr=myArr.join()
// console.log(typeof newArr) //string

//slice, splice
console.log("A",myArr) //A [ 0, 1, 2, 3, 4, 5 ]
const myn1=myArr.slice(1,4) //It will not include the till second parameter //[ 1, 2, 3 ] and it will not manipulate original data
console.log(myn1);
console.log("B",myArr); //B [ 0, 1, 2, 3, 4, 5 ]

const myn2=myArr.splice(1,4)//It will include till second parameter //[ 1, 2, 3, 4 ] and it will manipulate the orginal data
console.log(myn2)
console.log("C",myArr) //C [ 0, 5 ]
 