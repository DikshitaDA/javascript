//  const tinderUser = new Object();  //singleton
 const tinderUser ={}; //non-singleton

 tinderUser.name="Pradeep"
 tinderUser.age=28
 tinderUser.email="deep96@microsoft.com"

//  console.log(tinderUser); //{ name: 'Pradeep', age: 28, email: 'deep96@microsoft.com' }

 const regularUser={
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"Pradeep",
            lastname:"Acharya"
        }
    }
 } 

//  console.log(regularUser.fullname) //{ userfullname: { firstname: 'Pradeep', lastname: 'Acharya' } }

//  console.log(regularUser.fullname.userfullname.lastname)  //Acharya



//merging two or more objects

const obj1={1:"a",2:"b"}
const obj2={3:"a",4:"b"}

// const obj3={obj1,obj2}  //{ obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }

// const obj3=Object.assign(obj1,obj2)  //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

const obj3=Object.assign({},obj1,obj2)
// console.log(obj3) //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }


  const users={
    id:"Pradeep",
    email:"pradeep97@gmail.com"
  }
//   users[1].email
//   console.log(tinderUser);

//   console.log(Object.keys(tinderUser)) //will put the attributes in an array, //[ 'name', 'age', 'email' ]
//   console.log(Object.values(tinderUser))
//   console.log(Object.entries(tinderUser)) //will put key:value pair in an array, //[['name', 'Pradeep' ],['age', 28],['email', 'deep96@microsoft.com']]
  console.log(tinderUser.hasOwnProperty('isLoggedIn')) //false
  console.log(tinderUser.hasOwnProperty("name")) //true