// const student ={
//     name:"John",
//     age:21
// }
// console.log(student)

// const result=JSON.stringify(student)
// console.log(result)


const studentJSON = '{"name":"John","age":21}';

const result = JSON.parse(studentJSON);

console.log(result);        // { name: 'John', age: 21 }
console.log(result.name);   // John
