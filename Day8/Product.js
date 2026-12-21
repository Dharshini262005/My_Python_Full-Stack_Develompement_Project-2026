const products = [
    {name: "Laptop", price: 500000},
    {name: "Mobile", price: 20000},
    {name: "Headphones", price: 1000},
    {name: "Mouse", price: 600},
    {name:"KeyBoard",price:350},
    {name:"Laptop Stand",price:500},
    {name:"Mose Pad",price:500},
    {name:"Monitor",price:15000},
    {name:"Webcam",price:2000}
];
const allproducts = document.getElementById("allproducts");
products.forEach(product => {
    allproducts.innerHTML += `<div class="product">${product.name} - Rs.${product.price}</div>`;
});
const filteredproducts = document.getElementById("filteredproducts");
const filteredProducts = products.filter(product => product.price > 1000);
filteredProducts.forEach(product => {
    filteredproducts.innerHTML += `<div class="product">${product.name} - Rs.${product.price}</div>`;
});
const sortedProducts = [...products].sort((a, b) => a.price - b.price);
const sortedDiv = document.getElementById("sortedproducts");
sortedProducts.forEach(product => {
    sortedDiv.innerHTML += `<div class="product">${product.name} - Rs.${product.price}</div>`;
});
const total = products.reduce((sum, product) => sum + product.price, 0);
document.getElementById("totalprice").textContent = "Rs." + total;