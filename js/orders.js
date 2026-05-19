let cart = getData("cart") || [];

let selectedCustomer = null;

/* =========================
   LOAD MENU ITEMS
========================= */

function loadMenuItems(){

    const select =
    document.getElementById("itemSelect");

    select.innerHTML = `

        <option value="">
            Select Item
        </option>

    `;

    const items =
    getData("items") || [];

    items.forEach(item => {

        const option =
        document.createElement("option");

        option.value = item.code;

        option.textContent =
        `${item.name} - Rs.${item.price}`;

        select.appendChild(option);
    });
}

/* =========================
   SEARCH CUSTOMERS
========================= */

function searchCustomers(){

    const keyword =
    document.getElementById("customerSearch")
    .value
    .toLowerCase();

    const customers =
    getData("customers") || [];

    const select =
    document.getElementById("customerSelect");

    select.innerHTML = `
        <option value="">
            Select Customer
        </option>
    `;

    const filteredCustomers =
    customers.filter(customer =>

        customer.name
        .toLowerCase()
        .includes(keyword)
    );

    filteredCustomers.forEach(customer => {

        select.innerHTML += `

        <option value="${customer.id}">

            ${customer.name}
            (${customer.phone})

        </option>
        `;
    });
}

/* =========================
   SELECT CUSTOMER
========================= */

function selectCustomer(){

    const customerId =
    document.getElementById("customerSelect").value;

    const customers =
    getData("customers") || [];

    const customer =
    customers.find(c => c.id === customerId);

    if(customer){

        selectedCustomer = customer;

        document.getElementById(
            "selectedCustomerPhone"
        ).value = customer.phone;

        document.getElementById(
            "selectedCustomerId"
        ).value = customer.id;
    }
}

/* =========================
   AUTO LOAD DETAILS
========================= */

function loadSelectedItemDetails(){

    const items =
    getData("items") || [];

    const code =
    document.getElementById("itemSelect").value;

    /* EMPTY SELECTION */

    if(code === ""){

        document.getElementById("discount").value = "";

        document.getElementById("availableStock").value = "";

        return;
    }

    const item =
    items.find(i => i.code === code);

    if(item){

        document.getElementById("discount").value =
        item.discount || 0;

        document.getElementById("availableStock").value =
        item.quantity;
    }
}

/* =========================
   ADD TO CART
========================= */

function addToCart(){

    const items =
    getData("items") || [];

    const code =
    document.getElementById("itemSelect").value;

    const quantity =
    Number(
        document.getElementById("orderQuantity").value
    );

    const item =
    items.find(i => i.code === code);

    if(!item){

        alert("Select an item");
        return;
    }

    if(!quantity || quantity <= 0){

        alert("Enter valid quantity");
        return;
    }

    if(quantity > item.quantity){

        alert("Not enough stock available");
        return;
    }

    const discount =
    item.discount || 0;

    const discountedPrice =
    item.price -
    (item.price * discount / 100);

    const totalPrice =
    discountedPrice * quantity;

    const existingItem =
    cart.find(c => c.code === code);

    if(existingItem){

        existingItem.quantity += quantity;

        existingItem.totalPrice =
        existingItem.quantity *
        discountedPrice;
    }
    else{

        cart.push({

            code:item.code,

            name:item.name,

            price:item.price,

            discount:discount,

            quantity:quantity,

            totalPrice:totalPrice
        });
    }

    saveData("cart",cart);

    displayCart();

    document.getElementById(
        "orderQuantity"
    ).value = "";
}

/* =========================
   DISPLAY CART
========================= */

function displayCart(){

    const table =
    document.getElementById("cartTable");

    table.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.totalPrice;

        table.innerHTML += `

        <tr>

            <td>${item.name}</td>

            <td>

                <button onclick="decreaseQty(${index})">
                    -
                </button>

                ${item.quantity}

                <button onclick="increaseQty(${index})">
                    +
                </button>

            </td>

            <td>
                Rs.${item.price}
            </td>

            <td>
                Rs.${item.totalPrice.toFixed(2)}
            </td>

            <td>

                <button onclick="removeItem(${index})">

                    Delete

                </button>

            </td>

        </tr>
        `;
    });

    document.getElementById("total").innerText =
    `Total: Rs.${total.toFixed(2)}`;
}

/* =========================
   INCREASE QTY
========================= */

function increaseQty(index){

    const items =
    getData("items") || [];

    const cartItem =
    cart[index];

    const stockItem =
    items.find(i => i.code === cartItem.code);

    if(cartItem.quantity >= stockItem.quantity){

        alert("Stock limit reached");
        return;
    }

    cartItem.quantity++;

    const discountedPrice =
    cartItem.price -
    (cartItem.price *
    cartItem.discount / 100);

    cartItem.totalPrice =
    cartItem.quantity *
    discountedPrice;

    saveData("cart",cart);

    displayCart();
}

/* =========================
   DECREASE QTY
========================= */

function decreaseQty(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

        const discountedPrice =
        cart[index].price -
        (cart[index].price *
        cart[index].discount / 100);

        cart[index].totalPrice =
        cart[index].quantity *
        discountedPrice;
    }
    else{

        cart.splice(index,1);
    }

    saveData("cart",cart);

    displayCart();
}

/* =========================
   REMOVE ITEM
========================= */

function removeItem(index){

    cart.splice(index,1);

    saveData("cart",cart);

    displayCart();
}

/* =========================
   CHECKOUT
========================= */

function checkout(){

    let items =
    getData("items") || [];

    let orders =
    getData("orders") || [];

    /* CUSTOMER CHECK */

    if(!selectedCustomer){

        alert("Please select a customer");
        return;
    }

    /* UPDATE STOCK */

    cart.forEach(cartItem => {

        const item =
        items.find(i => i.code === cartItem.code);

        if(item){

            item.quantity -= cartItem.quantity;
        }
    });

    saveData("items",items);

    /* CALCULATE TOTAL */

    let totalAmount = 0;

    cart.forEach(item => {

        totalAmount += item.totalPrice;
    });

    /* SAVE ORDER */

    const order = {

        orderId:
        "ORD" + Date.now(),

        customerId:
        selectedCustomer.customerId,

        customerName:
        selectedCustomer.name,

        customerPhone:
        selectedCustomer.phone,

        items:cart,

        total:totalAmount,

        date:new Date().toISOString()
    };

    orders.push(order);

    saveData("orders",orders);

    /* SUCCESS */

    alert("Checkout Successful!");

    /* CLEAR CART */

    cart = [];

    saveData("cart",cart);

    displayCart();

    /* RESET FIELDS */

    document.getElementById("customerSearch").value = "";

    document.getElementById("customerList").innerHTML = "";

    document.getElementById("orderQuantity").value = "";

    document.getElementById("availableStock").value = "";

    document.getElementById("discount").value = "";

    selectedCustomer = null;

    loadMenuItems();
}
/* =========================
   PDF
========================= */

function generatePDF(){

    const { jsPDF } =
    window.jspdf;

    const doc =
    new jsPDF();

    doc.text(
        "MOS Burgers Receipt",
        20,
        20
    );

    if(selectedCustomer){

        doc.text(
            `Customer: ${selectedCustomer.name}`,
            20,
            30
        );

        doc.text(
            `Phone: ${selectedCustomer.phone}`,
            20,
            38
        );
    }

    let y = 50;

    let total = 0;

    cart.forEach(item => {

        total += item.totalPrice;

        doc.text(

            `${item.name}
             | Qty:${item.quantity}
             | Rs.${item.totalPrice.toFixed(2)}`,

            20,
            y
        );

        y += 10;
    });

    doc.text(

        `Final Total:
        Rs.${total.toFixed(2)}`,

        20,
        y + 10
    );

    doc.save("receipt.pdf");
}

/* =========================
   INITIAL LOAD
========================= */

window.onload = function(){

    loadMenuItems();

    displayCart();
};