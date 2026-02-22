// // const products=[
// //     {id:1,name:"Product 1",desc:"This is description",price:100,catagory:"Laptop"},
// //     {id:2,name:"Product 2",desc:"This is description",price:120,catagory:"Desktop"},
// //     {id:3,name:"Product 3",desc:"This is description",price:150,catagory:"Laptop"},
// //     {id:4,name:"Product 4",desc:"This is description",price:150,catagory:"Desktop"},
// //     {id:5,name:"Product 5",desc:"This is description",price:150,catagory:"Laptop"},
// //     {id:6,name:"Product 6",desc:"This is description",price:150,catagory:"Laptop"}
// // ];

// // const cart = []
// // function addToCart(text){
// //     const product = products.find(product => product.id === text);
    
// //     if(product){
// //         cart.push(product);
// //     }
// // } 
// // addToCart(1)
// // addToCart(3)
// // addToCart(5)
// // console.log(cart);


// const products=[
//     {id:1,name:"Product 1",desc:"This is description",price:100,catagory:"Laptop"},
//     {id:2,name:"Product 2",desc:"This is description",price:120,catagory:"Desktop"},
//     {id:3,name:"Product 3",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:4,name:"Product 4",desc:"This is description",price:150,catagory:"Desktop"},
//     {id:5,name:"Product 5",desc:"This is description",price:150,catagory:"Laptop"},
//     {id:6,name:"Product 6",desc:"This is description",price:150,catagory:"Laptop"}
// ];

// const cart = []
// function addToCart(productId){
//     const product = products.find(product => product.id === productId);
    
//    cart.push({...product,quantity:1});
// } 

// function increment(productId){
//     const product = cart.find(product => product.id ===productId);
//     product.quantity++;
// }

// function decrement(productId){
//     const product = cart.find(product => product.id ===productId);
//     product.quantity--;
// }

// function calculateTotal(){
//     let total= cart.reduce((sum,item) =>{
//         return sum +(item.price * item.quantity)
//     },0);
//     return total;

// }




// function placeOrder(){
//     let total=0;
//    for(let i=0;i<cart.length;i++){
//     total = total + cart[i].price * cart[i].quantity ;
//   }
//     const order={
//         email:"john@gmail.com",
//         items:cart,
//         orderValue:total,
//         orderId: 1,
//         date:new Date()

//     }
//     // console.log(order)
//     console.log()
//     cart.forEach((product)=>console.log(`${product.id}-${product.name}-${product.desc}-${product.price}-${product.quantity}`))

// }

// console.log("********Flipkart********")
// products.forEach((product)=>console.log(`${product.id}-${product.name}-${product.desc}-${product.price}-${product.catagory}`))

// addToCart(1)
// addToCart(3)
// addToCart(5)
// //console.log(cart);


// increment(1)
// increment(3)
// increment(5)
// // console.log(cart)

// // decrement (1)
// // decrement (3)
// // decrement (5)
// // console.log(cart)
// console.log("-----------------------------------------------");
// placeOrder()









const products = [
  {
    id: 1,
    name: "Product 1",
    desc: "This is description",
    price: 100,
    category: "Laptop",
  },
  {
    id: 2,
    name: "Product 2",
    desc: "This is description",
    price: 120,
    category: "Desktop",
  },
  {
    id: 3,
    name: "Product 3",
    desc: "This is description",
    price: 150,
    category: "Laptop",
  },
  {
    id: 4,
    name: "Product 4",
    desc: "This is description",
    price: 100,
    category: "Laptop",
  },
  {
    id: 5,
    name: "Product 5",
    desc: "This is description",
    price: 120,
    category: "Desktop",
  },
  {
    id: 6,
    name: "Product 6",
    desc: "This is description",
    price: 150,
    category: "Laptop",
  },
];
const cart = [];
function addToCart(productId) {
  const product = products.find((product) => product.id === productId);
  cart.push({ ...product, quantity: 1 });
}
function increment(productId) {
  const item = cart.find((product) => product.id === productId);
  item.quantity++;
}
function decrement(productId) {
  const item = cart.find((product) => product.id === productId);
  item.quantity--;
}
const userEmail = "john@gmail.com";

function calculateTotal() {
  let total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return total;
}
function placeOrder() {
  if (cart.length === 0) {
    console.log("Cart is empty");
    return;
  }

  const total = calculateTotal();

  const order = {
    email: userEmail,
    items: cart,
    orderValue: total,
    // totalValue: productTotal,
  };

  console.log(`Order placed successfully by ${order.email}`);

  order.items.forEach((item) => {
    console.log(
      `${item.id}-${item.name}-${item.desc}-${item.quantity}-${item.price}-${item.price * item.quantity}`,
    );
  });

  // console.log("product total", productTotal);

  console.log("Total order value", total);
}

//console.log(products)
console.log("***Flipkart***");
products.forEach((product) => {
  // console.log(product.id, product.name, product.desc, product.price);
  console.log(`${product.id}-${product.name}-${product.desc}-${product.price}`);
});

console.log("--------------------------");
addToCart(1);
addToCart(3);
addToCart(5);
// console.log(cart);
increment(1);
increment(5);
// console.log(cart);
decrement(1);
// console.log(cart);
placeOrder();