// function greet(){
//     console.log("Hello, World!");

// }
// greet();
// greet();

// function greet(name){
//     console.log("Hello " + name);

// }
// greet("jhon")
// greet("Cathy")

// function greet(name,place){

    //console.log("My name is " + name+". I am from " + place +".");

//    console.log(`My name is ${name}. I am from ${place}.`);
// }
// greet("jhon", "Florida")


//write a function to accept two numbers and print their Sum

// function add(num1,num2){
//     console.log(`The sum of ${num1} and ${num2} is ${num1+num2}.`);
// }
// add(5,6);


// function add(x,y){
//     return x+y; 
// }
// let result=add(10,20);
// console.log(result)

function table(num){
    for(let i =1;i<=10;i++){
        console.log(`${num} * ${i} = ${num*i}`);
    }
}
table(5);