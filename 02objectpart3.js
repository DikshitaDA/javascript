const course={
    course:"js in hindi",
    price:"999",
    courseInstructor:"hitesh"
}

//De-structuring of objects

// course.courseInstructor
const {courseInstructor}=course //it will select the key value which is in curly braces  //hitesh
console.log(courseInstructor)
const price =course //it will assign whole course to the price variable //{ course: 'js in hindi', price: '999', courseInstructor: 'hitesh' }
// console.log(price)

const {courseInstructor:instructor} =course
console.log(instructor) //will give another name to courseInstructor  //hitesh

