let items = getData("items") || [];
let editIndex = -1;

/* =========================
   DISPLAY ITEMS
========================= */

function displayItems(){

    const table =
    document.getElementById("itemTable");

    table.innerHTML = "";

    items.forEach((item,index)=>{

        const today =
        new Date();

        const expiryDate =
        new Date(item.expiry);

        const timeDifference =
        expiryDate - today;

        const daysLeft =
        Math.ceil(
            timeDifference /
            (1000 * 60 * 60 * 24)
        );

        /* EXPIRED */

        let expiryColor = "white";

        if(daysLeft < 0){

            expiryColor = "red";
        }

        /* EXPIRING SOON */

        else if(daysLeft <= 7){

            expiryColor = "orange";
        }

        /* LOW STOCK */

        let stockColor =
        item.quantity <= 5
        ? "red"
        : "white";

        table.innerHTML += `

        <tr>

            <td>${item.code}</td>

            <td>${item.name}</td>

            <td>${item.category}</td>

            <td>Rs.${item.price}</td>

            <td style="color:${stockColor}">
                ${item.quantity}
            </td>

            <td>
                ${item.discount || 0}%
            </td>

            <td style="color:${expiryColor}">
                ${item.expiry}
            </td>

            <td>

                <button class="action-btn"
                 onclick="editItem(${index})">

                     Edit

                </button>

                <button class="action-btn" 
                onclick="deleteItem(${index})">

                    Delete

                </button>

            </td>
        </tr>

        `;
    });
}

/* =========================
   ADD ITEM
========================= */

function addItem(){

    const code =
    document.getElementById("code").value;

    const name =
    document.getElementById("name").value;

    const category =
    document.getElementById("category").value;

    const price =
    Number(
        document.getElementById("price").value
    );

    const quantity =
    Number(
        document.getElementById("quantity").value
    );

    const discount =
    Number(
        document.getElementById("discount").value
    );

    const expiry =
    document.getElementById("expiry").value;

    if(
        !code ||
        !name ||
        !category ||
        !price ||
        !quantity ||
        !expiry
    ){

        alert("Please fill all fields");

        return;
    }

    const item = {

        code,
        name,
        category,
        price,
        quantity,
        discount,
        expiry
    };

    /* UPDATE EXISTING ITEM */

    if(editIndex !== -1){

        items[editIndex] = item;

        alert("Item Updated Successfully");

        editIndex = -1;
    }

    /* ADD NEW ITEM */

    else{

        items.push(item);

        alert("Item Added Successfully");
    }

    saveData("items",items);

    displayItems();

    checkExpiryAlerts();

    clearInputs();
}

/* =========================
   EDIT ITEM
========================= */

function editItem(index){

    const item = items[index];

    document.getElementById("code").value =
    item.code;

    document.getElementById("name").value =
    item.name;

    document.getElementById("category").value =
    item.category;

    document.getElementById("price").value =
    item.price;

    document.getElementById("quantity").value =
    item.quantity;

    document.getElementById("discount").value =
    item.discount;

    document.getElementById("expiry").value =
    item.expiry;

    editIndex = index;
}
/* =========================
   DELETE ITEM
========================= */

function deleteItem(index){

    items.splice(index,1);

    saveData("items",items);

    displayItems();
}

/* =========================
   CLEAR INPUTS
========================= */

function clearInputs(){

    document.getElementById("code").value = "";

    document.getElementById("name").value = "";

    document.getElementById("category").value = "";

    document.getElementById("price").value = "";

    document.getElementById("quantity").value = "";

    document.getElementById("newStock").value = "";

    document.getElementById("discount").value = "";

    document.getElementById("expiry").value = "";
}

/* =========================
   EXPIRY ALERTS
========================= */

function checkExpiryAlerts(){

    const today =
    new Date();

    let warningItems = [];

    items.forEach(item => {

        const expiryDate =
        new Date(item.expiry);

        const timeDifference =
        expiryDate - today;

        const daysLeft =
        Math.ceil(
            timeDifference /
            (1000 * 60 * 60 * 24)
        );

        /* EXPIRING SOON */

        if(daysLeft >= 0 && daysLeft <= 7){

            warningItems.push(

                `${item.name} expires in ${daysLeft} day(s)`

            );
        }

        /* EXPIRED */

        if(daysLeft < 0){

            warningItems.push(

                `${item.name} is EXPIRED`

            );
        }
    });

    if(warningItems.length > 0){

        alert(

            "Expiry Alerts:\n\n" +

            warningItems.join("\n")

        );
    }
}

/* =========================
   INITIAL LOAD
========================= */

displayItems();

checkExpiryAlerts();