// ADD TO CART FROM MENU

let buttons = document.querySelectorAll(".add-btn");

buttons.forEach(btn => {

btn.addEventListener("click", function(){

let card = this.closest(".menu-card");

let name = card.querySelector("h3").innerText;
let priceText = card.querySelector(".price").innerText;
let price = parseInt(priceText.replace("₹",""));
let image = card.querySelector("img").src;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name:name,
price:price,
image:image,
qty:1
});

localStorage.setItem("cart",JSON.stringify(cart));

alert(name + " Added To Cart");

});

});


// SHOW CART ITEMS

const orderList = document.getElementById("orderList");

if(orderList){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach((item,index)=>{

let itemTotal = item.price * item.qty;

total += itemTotal;

orderList.innerHTML += `
<tr>
<td><img src="${item.image}" width="60"></td>
<td>${item.name}</td>
<td>₹${item.price}</td>
<td>${item.qty}</td>
<td>₹${itemTotal}</td>
<td>
<button onclick="removeItem(${index})">❌ Remove</button>
</td>
</tr>
`;

});

// GRAND TOTAL SHOW
document.getElementById("grandTotal").innerText =
"Total Price : ₹" + total;

// PAYMENT PAGE க்கு total save
localStorage.setItem("grandTotal", total);

}


// REMOVE ITEM

function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

location.reload();

}


// PAYMENT PAGE

function goToPayment(){

window.location.href = "payment.html";

}


// TABLE BOOKING

let bookingForm = document.getElementById("bookingForm");

if(bookingForm){

bookingForm.addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let people = document.getElementById("people").value;
let date = document.getElementById("date").value;
let time = document.getElementById("time").value;

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

bookings.push({
name:name,
people:people,
date:date,
time:time
});

localStorage.setItem("bookings",JSON.stringify(bookings));

alert("Table Booked Successfully");

bookingForm.reset();

});

}


// SHOW BOOKINGS

let tableList = document.getElementById("tableList");

if(tableList){

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

bookings.forEach(b=>{

let time = b.time;

let hour = time.split(":")[0];
let minute = time.split(":")[1];

let ampm = hour >= 12 ? "PM" : "AM";

hour = hour % 12;
hour = hour ? hour : 12;

let finalTime = hour + ":" + minute + " " + ampm;

tableList.innerHTML += `
<div class="card">
<h3>${b.name}</h3>
<p>People : ${b.people}</p>
<p>Date : ${b.date}</p>
<p>Time : ${finalTime}</p>
</div>
`;

});

}


// MENU CARD ANIMATION

let cards = document.querySelectorAll(".menu-card");

cards.forEach(card=>{
card.classList.add("hide");
});

function showCards(){

let triggerBottom = window.innerHeight * 0.9;

cards.forEach(card => {

let cardTop = card.getBoundingClientRect().top;

if(cardTop < triggerBottom){
card.classList.remove("hide");
}

});

}

window.addEventListener("scroll",showCards);