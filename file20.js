// const products=[
//     {id:1,name:"Product 1",desc:"This is description",price:100,catagory:"Laptop"},
//     {id:2,name:"Product 2",desc:"This is description",price:120,catagory:"Desktop"},
//     {id:3,name:"Product 3",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:4,name:"Product 4",desc:"This is description",price:150,catagory:"Desktop"},
//     {id:5,name:"Product 5",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:6,name:"Product 6",desc:"This is description",price:150,catagory:"Laptop"}
// ];

// let search = "Laptop";
//  const resultArray = products.filter((product)=> product.catagory === search);
//     // const obj= {...product};
//     // return obj;

 //  console.log(resultArray);




const products=[
    {id:1,name:"user1",product:"laptop1",price:1000,decription:"electronics product",category:"portable"},
    {id:2,name:"user2",product:"laptop2",price:2000,decription:"electronics product",category:"desktop"},
    {id:3,name:"user3",product:"laptop3",price:3000,decription:"electronics product",category:"remote"},
    {id:4,name:"user4",product:"laptop4",price:5000,decription:"electronics product",category:"workstation"},
    {id:5,name:"user5",product:"laptop5",price:5000,decription:"electronics product",category:"client work"},
    {id:6,name:"user6",product:"laptop6",price:6000,decription:"electronics product",category:"office work"}
]

let text="desktop"
let category="laptop6"
// method-1......................................
// const resultArray =products.map((product)=>{
//     const obj={...product};
//     return obj;
// })


// method-2......................................
// const resultArray=products.map((product)=>{
//     return product;
// })


// method-2 optimal ...............................
// const resultArray=products.map((product)=>product);


// method - for searching...............................
// const resultArray=products.map((product)=>product)
//     .filter((product)=>product.product.includes(search));

// const resultArray=products.filter((product)=>{
//     return product.category ===search;
// })

const resultArray=products.filter((product)=>product.category ===search);
console.log(resultArray);