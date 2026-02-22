// const products=[
//     {id:1,name:"Product 1",desc:"This is description",price:100,catagory:"Laptop"},
//     {id:2,name:"Product 2",desc:"This is description",price:120,catagory:"Desktop"},
//     {id:3,name:"Product 3",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:4,name:"Product 4",desc:"This is description",price:150,catagory:"Desktop"},
//     {id:5,name:"Product 5",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:6,name:"Product 6",desc:"This is description",price:150,catagory:"Laptop"}
// ];

// let catagory = "ProductId";
// let text =  1;

//  const resultArray = products.filter((product)=> product.id === text);

 

//  console.log(resultArray);


const products=[
    {id:1,name:"Product 1",desc:"This is description",price:100,catagory:"Laptop"},
    {id:2,name:"Product 2",desc:"This is description",price:120,catagory:"Desktop"},
    {id:3,name:"Product 3",desc:"This is description",price:150,catagory:"Laptop"},
    {id:4,name:"Product 4",desc:"This is description",price:150,catagory:"Desktop"},
    {id:5,name:"Product 5",desc:"This is description",price:150,catagory:"Laptop"},
    {id:6,name:"Product 6",desc:"This is description",price:150,catagory:"Laptop"}
];

let catagory = "ProductId";
let text =  1;

 const resultArray = products.find((product)=> product.id === text);

 

 console.log(resultArray);
