// let a=300
// if(true){
//     let a=10
//     const b=20
//     var c=30
//     console.log("INNER:",a);//we cannot access these values outside the scope,except c which is of type var
// }

// console.log(a)

// console.log(c)




function one(){
    const username="Pradeep"

    function two(){
        const website="youtube.com"
        console.log(username);
    }
    // console.log(website);//This will not be printed,because it's inside the function scope. 
    two();
}
one(); 


if(true){
    const username="Pradeep"
    if(username==="Pradeep"){
        const website="youtube"
        console.log(username+website);
    }
}

function addone(num){
    return num+1
}

addone(5)

const addTwo=function(num){
    return num+2
}


addTwo(5)