let data = [
{ id:1, name:"iPhone", price:80000, category:"mobile", img:"https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg"},
{ id:2, name:"Samsung", price:70000, category:"mobile", img:"https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg"},
{ id:3, name:"MacBook", price:120000, category:"laptop", img:"https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg"},
{ id:4, name:"Shoes", price:5000, category:"fashion", img:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"}
];

// PRODUCTS PAGE
if(document.getElementById("products")){
let category = new URLSearchParams(window.location.search).get("category");
let filtered = data.filter(p => p.category === category);

document.getElementById("products").innerHTML =
filtered.map(p => `
<div class="card">
<img src="${p.img}">
<h4>${p.name}</h4>
<p>₹${p.price}</p>
<a href="product.html?id=${p.id}">View</a>
</div>
`).join("");
}

// PRODUCT PAGE
if(document.getElementById("product")){
let id = new URLSearchParams(window.location.search).get("id");
let p = data.find(x=>x.id==id);

document.getElementById("product").innerHTML = `
<img src="${p.img}" width="300">
<h2>${p.name}</h2>
<p>₹${p.price}</p>
<button onclick="addCart('${p.name}')">Add to Cart</button>
`;
}

// CART
function addCart(name){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push(name);
localStorage.setItem("cart", JSON.stringify(cart));
alert("Added");
}

if(document.getElementById("cart")){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
document.getElementById("cart").innerHTML =
cart.map(i => `<li>${i}</li>`).join("");
}

// PAYMENT
function pay(){
alert("Payment Success");
localStorage.clear();
}