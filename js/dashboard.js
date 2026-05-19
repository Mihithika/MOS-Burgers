/* =========================
   LOGIN CHECK
========================= */

if(!localStorage.getItem("loggedIn")){

    window.location.href =
    "login.html";
}

/* =========================
   DATE
========================= */

const today =
new Date();

document.getElementById("date")
.innerText =
today.toDateString();

/* =========================
   CLOCK
========================= */

function updateClock(){

    const now =
    new Date();

    document.getElementById("clock")
    .innerText =
    now.toLocaleTimeString();
}

setInterval(updateClock,1000);

updateClock();

/* =========================
   LOAD USERNAME
========================= */

const currentUser =
localStorage.getItem("currentUser");

document.getElementById("welcomeText")
.innerText =
`Welcome Back, ${currentUser}! 👋`;

/* =========================
   LOAD DATA
========================= */

const items =
JSON.parse(
    localStorage.getItem("items")
) || [];

const customers =
JSON.parse(
    localStorage.getItem("customers")
) || [];

const orders =
JSON.parse(
    localStorage.getItem("orders")
) || [];

/* =========================
   TOTAL SALES
========================= */

let totalSales = 0;

orders.forEach(order => {

    totalSales +=
    order.total || 0;
});

document.getElementById("salesToday")
.innerText =
`Rs.${totalSales.toFixed(2)}`;

/* =========================
   TOTAL ORDERS
========================= */

document.getElementById("ordersToday")
.innerText =
orders.length;

/* =========================
   TOTAL CUSTOMERS
========================= */

document.getElementById("customerCount")
.innerText =
customers.length;

/* =========================
   TOTAL ITEMS
========================= */

document.getElementById("itemCount")
.innerText =
items.length;

/* =========================
   LOW STOCK TABLE
========================= */

const lowStockTable =
document.getElementById("lowStockTable");

lowStockTable.innerHTML = "";

items.forEach(item => {

    if(item.quantity <= 5){

        lowStockTable.innerHTML += `

        <tr>

            <td>${item.name}</td>

            <td style="color:red;">

                ${item.quantity}

            </td>

        </tr>
        `;
    }
});

/* =========================
   RECENT ORDERS TABLE
========================= */

const recentOrdersTable =
document.getElementById(
    "recentOrdersTable"
);

recentOrdersTable.innerHTML = "";

/* SHOW LAST 5 ORDERS */

orders.slice(-5).reverse().forEach(order => {

    recentOrdersTable.innerHTML += `

    <tr>

        <td>${order.customerId}</td>

        <td>${order.customerName}</td>

        <td>Rs.${order.total.toFixed(2)}</td>

    </tr>
    `;
});

/* =========================
   NAVIGATION
========================= */

function goTo(page){

    window.location.href = page;
}

/* =========================
   LOGOUT
========================= */

function logout(){

    localStorage.removeItem("loggedIn");

    window.location.href =
    "login.html";
}