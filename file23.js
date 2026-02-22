numbers=[5,3,6,1]
// numbers.forEach(()=>{})

// numbers.forEach(()=>{})
//forEach() – Used to loop through an array and perform an action; it does not return a new array.
// numbers.forEach((number) => {
//     console.log(number);
// });


// numbers.map(()=>{})
//map() – Used to transform each element and return a new array with updated values.
// const newArray = numbers.map((number)=>{
//     return number+1;
// })
// console.log(newArray)



//numbers.filter(()=>{})
//filter() – Used to return a new array containing only elements that match a condition.
// const evenNumbers= numbers.filter((number)=>{
//     return number%2===0;
// } )
// console.log(evenNumbers)


// numbers.find(()=>{})
//find() – Used to return the first element that satisfies a condition.
// const result=numbers.find((number)=>{
//     return number > 3
// })
// console.log(result)


// numbers.reduce(()=>{})
//reduce() – Used to calculate a single value (like sum or total) from an array.
// const result = numbers.reduce((sum,number)=>{
//     return sum+number
// },0)
// console.log(result)

// number.some(()=>{})
//some() – Used to check if at least one element in an array satisfies a condition. It returns true if any element matches, otherwise false.

// const result = number.some((number)=>{
//     return number > 20
// })
// console.log(result)

// let marks=[78,50,90,20];
// const result = marks.some((mark)=>{
//     return mark >50;

// })
// if(result) console.log("Pass")
//     else (console.log("fail"))


// numbers.every(()=>{})
//every() – Used to check if all elements in an array satisfy a condition. It returns true only if every element matches, otherwise false.

// let marks=[78,50,90,20];
// const result = marks.every((mark)=>{
//     return mark >50;

// })
// if(result) console.log("Pass")
//     else (console.log("fail"))


