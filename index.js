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

//Practicing the map() method here
//map() method is used to create a new array by transforming each element in an existing array.

const numbers = [2,3,5,8,9];
const result = numbers.map(num => num * 2);
console.log(result);

//ANOTHER EXAMPLE

const users = [
    {name: "sandhya", age: 21},
    {name: "Ravi", age: 22},
    {name: "Priya", age: 20}
];

const names = users.map(user => user.name);
console.log(names);

//MIni Practice
const prices = [100, 200, 300, 400];

const newPrices = prices.map(price => price + 50);

console.log(newPrices);

//Excercie: Applying targeted discounts
//New Task....

const productS = [
  { name: "Smartphone", price: 699, category: "electronics", rating: 4.5, inStock: true },
  { name: "Laptop", price: 1299, category: "electronics", rating: 4.8, inStock: false },
  { name: "Desk Lamp", price: 49, category: "furniture", rating: 4.2, inStock: true },
  { name: "Office Chair", price: 199, category: "furniture", rating: 4.3, inStock: true },
  { name: "Wireless Headphones", price: 149, category: "electronics", rating: 4.6, inStock: true },
  { name: "Bluetooth Speaker", price: 89, category: "electronics", rating: 4.4, inStock: false },
  { name: "Bookshelf", price: 120, category: "furniture", rating: 4.1, inStock: true },
  { name: "Yoga Mat", price: 35, category: "sports", rating: 4.5, inStock: true },
  { name: "Tennis Racket", price: 99, category: "sports", rating: 4.0, inStock: true },
  { name: "Cookbook", price: 29, category: "books", rating: 4.7, inStock: true },
  { name: "Sci-Fi Novel", price: 19, category: "books", rating: 4.6, inStock: false },
  { name: "Gaming Mouse", price: 79, category: "electronics", rating: 4.5, inStock: true },
  { name: "Monitor", price: 299, category: "electronics", rating: 4.7, inStock: true },
  { name: "Mechanical Keyboard", price: 139, category: "electronics", rating: 4.6, inStock: true },
  { name: "LED Strip Lights", price: 59, category: "electronics", rating: 4.3, inStock: true },
  { name: "Bed Frame", price: 399, category: "furniture", rating: 4.2, inStock: true },
  { name: "Mattress", price: 499, category: "furniture", rating: 4.5, inStock: false },
  { name: "Running Shoes", price: 129, category: "clothing", rating: 4.4, inStock: true },
  { name: "T-Shirt", price: 25, category: "clothing", rating: 4.1, inStock: true },
  { name: "Winter Jacket", price: 189, category: "clothing", rating: 4.6, inStock: false },
  { name: "Novelty Mug", price: 15, category: "kitchen", rating: 4.0, inStock: true },
  { name: "Blender", price: 89, category: "kitchen", rating: 4.4, inStock: true },
  { name: "Coffee Maker", price: 149, category: "kitchen", rating: 4.7, inStock: true },
  { name: "Travel Backpack", price: 89, category: "clothing", rating: 4.5, inStock: true },
  { name: "Water Bottle", price: 25, category: "sports", rating: 4.2, inStock: true },
  { name: "Electric Toothbrush", price: 99, category: "electronics", rating: 4.5, inStock: true },
  { name: "Fiction Bestseller", price: 24, category: "books", rating: 4.8, inStock: true },
  { name: "Study Desk", price: 229, category: "furniture", rating: 4.3, inStock: true },
  { name: "Puzzle Game", price: 39, category: "toys", rating: 4.4, inStock: true },
  { name: "Board Game", price: 49, category: "toys", rating: 4.6, inStock: true }
];

const discountApplied = productS.map(producT =>{
  return {
    ...producT,
    price: producT.price * 0.9
  };
});
console.log(discountApplied);

//Anoter Practice
const students = [
  { name: "Ram", marks: 80 },
  { name: "Ravi", marks: 70 },
  { name: "Priya", marks: 90 }
];

const graceMarks = students.map(student =>{
    return {
        ...student,
        marks: student.marks + 5,
    };
});

console.log(graceMarks);


