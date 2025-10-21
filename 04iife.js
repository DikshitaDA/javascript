//Immediately Invoked Function Expressions


(function chai(){
    console.log('DB connected')
})(); //if we don't put semicolon here,we will get a error after executing next arrow function.
//DB connected


(()=>{
    console.log('DB connected Two');
})();  //DB connected Two


((name)=>{
    console.log(`DB is connected to ${name}`)
})('Pradeep')  //DB is connected to Pradeep


 