const products = [
    {name: "laptop", price: 500, color: "grey"},
    {name: "smartphone", price: 1000, color: "black"},
    {name: "keyboard", price: 2000, color: "lavender"},
    {name: "HeadPhones", price: 566, color: "red"}
];
console.log(products[0].name);
products.forEach((product)=>{
    product.price = product.price * 0.5;
});
console.log(products);