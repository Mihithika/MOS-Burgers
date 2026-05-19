/* =========================
   LOAD CUSTOMERS
========================= */

let customers =
getData("customers") || [];

/* =========================
   DISPLAY CUSTOMERS
========================= */

function displayCustomers(){

    const table =
    document.getElementById("customerTable");

    table.innerHTML = "";

    customers.forEach((customer,index)=>{

        table.innerHTML += `

        <tr>

            <td>${customer.id}</td>

            <td>${customer.name}</td>

            <td>${customer.phone}</td>

            <td>

                <button onclick="deleteCustomer(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;
    });
}

/* =========================
   GENERATE CUSTOMER ID
========================= */

function generateCustomerId(){

    if(customers.length === 0){

        return "C001";
    }

    const lastCustomer =
    customers[customers.length - 1];

    const lastId =
    parseInt(
        lastCustomer.id.substring(1)
    );

    const newId =
    lastId + 1;

    return "C" +
    String(newId).padStart(3,"0");
}

/* =========================
   ADD CUSTOMER
========================= */

function addCustomer(){

    const name =
    document.getElementById("customerName")
    .value
    .trim();

    const phone =
    document.getElementById("customerPhone")
    .value
    .trim();

    /* VALIDATION */

    if(!name || !phone){

        alert("Please fill all fields");

        return;
    }

    /* PREVENT DUPLICATES */

    const existingCustomer =
    customers.find(customer =>

        customer.phone === phone ||

        customer.name.toLowerCase() ===
        name.toLowerCase()
    );

    if(existingCustomer){

        alert("Customer already exists");

        return;
    }

    /* CREATE CUSTOMER */

    const customer = {

        id:generateCustomerId(),

        name:name,

        phone:phone
    };

    customers.push(customer);

    saveData("customers",customers);

    displayCustomers();

    clearInputs();

    alert("Customer Added Successfully");
}

/* =========================
   DELETE CUSTOMER
========================= */

function deleteCustomer(index){

    const confirmDelete =
    confirm(
        "Are you sure you want to delete this customer?"
    );

    if(confirmDelete){

        customers.splice(index,1);

        saveData("customers",customers);

        displayCustomers();
    }
}

/* =========================
   CLEAR INPUTS
========================= */

function clearInputs(){

    document.getElementById("customerName")
    .value = "";

    document.getElementById("customerPhone")
    .value = "";
}

/* =========================
   INITIAL LOAD
========================= */

displayCustomers();