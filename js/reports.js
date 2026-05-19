let chart;

function getOrders(){

    return JSON.parse(localStorage.getItem("orders")) || [];
}

function createChart(labels,data,label){

    const ctx =
    document.getElementById("salesChart");

    if(chart){

        chart.destroy();
    }

    chart = new Chart(ctx, {

        type:"bar",

        data:{

            labels:labels,

            datasets:[{

                label:label,

                data:data,

                borderWidth:1
            }]
        },

        options:{

            responsive:true,

            scales:{
                y:{
                    beginAtZero:true
                }
            }
        }
    });
}

/* =========================
   MONTHLY REPORT
========================= */

function loadMonthlyReport(){

    const orders = getOrders();

    let monthlySales = {};

    orders.forEach(order => {

        const orderDate =
        new Date(order.date);

        /* MONTH + YEAR */

        const monthYear =
        orderDate.toLocaleString(
            'default',
            {
                month:'long',
                year:'numeric'
            }
        );

        monthlySales[monthYear] =
        (monthlySales[monthYear] || 0)
        + Number(order.total);
    });

    const labels =
    Object.keys(monthlySales);

    const data =
    Object.values(monthlySales);

    createChart(

        labels,

        data,

        "Monthly Sales"
    );

    displayTable(

        ["Month","Total Sales"],

        labels.map((month,index)=>[

            month,

            "Rs." +
            data[index].toFixed(2)
        ])
    );
}

/* =========================
   ANNUAL REPORT
========================= */

function loadAnnualReport(){

    const orders = getOrders();

    let annualSales = {};

    orders.forEach(order => {

        const orderDate =
        new Date(order.date);

        /* YEAR */

        const year =
        orderDate.getFullYear();

        annualSales[year] =
        (annualSales[year] || 0)
        + Number(order.total);
    });

    const labels =
    Object.keys(annualSales);

    const data =
    Object.values(annualSales);

    createChart(

        labels,

        data,

        "Annual Sales"
    );

    displayTable(

        ["Year","Total Sales"],

        labels.map((year,index)=>[

            year,

            "Rs." +
            data[index].toFixed(2)
        ])
    );
}

/* TOP CUSTOMERS */

/* =========================
   TOP CUSTOMERS REPORT
========================= */

function loadTopCustomers(){

    const orders = getOrders();

    let customerData = {};

    /* GROUP ORDERS BY CUSTOMER ID */

    orders.forEach(order => {

        const customerId =
        order.customerId || "Unknown";

        if(!customerData[customerId]){

            customerData[customerId] = {

                customerName:
                order.customerName,

                customerPhone:
                order.customerPhone,

                totalOrders:0,

                totalSpent:0
            };
        }

        customerData[customerId]
        .totalOrders++;

        customerData[customerId]
        .totalSpent += order.total;
    });

    /* SORT BY HIGHEST SPENDING */

    const sortedCustomers =
    Object.entries(customerData)
    .sort((a,b)=>

        b[1].totalSpent -
        a[1].totalSpent
    );

    /* CHART DATA */

    const labels =
    sortedCustomers.map(customer =>

        customer[1].customerName
    );

    const data =
    sortedCustomers.map(customer =>

        customer[1].totalSpent
    );

    createChart(

        labels,

        data,

        "Highest Ordering Customers"
    );

    /* TABLE */

    displayTable(

        [

            "Customer ID",

            "Customer Name",

            "Phone Number",

            "Total Orders",

            "Total Spent"
        ],

        sortedCustomers.map(customer => [

            customer[0],

            customer[1].customerName,

            customer[1].customerPhone,

            customer[1].totalOrders,

            "Rs." +
            customer[1]
            .totalSpent
            .toFixed(2)
        ])
    );
}
/* =========================
   DISPLAY TABLE
========================= */

function displayTable(headers, rows){

    const head =
    document.getElementById("reportHead");

    const body =
    document.getElementById("reportBody");

    /* TABLE HEAD */

    head.innerHTML = `
        <tr>
            ${headers.map(header => `
                <th>${header}</th>
            `).join("")}
        </tr>
    `;

    /* TABLE BODY */

    body.innerHTML = rows.map(row => `

        <tr>

            ${row.map(column => `
                <td>${column}</td>
            `).join("")}

        </tr>

    `).join("");
}

/* DEFAULT LOAD */

loadMonthlyReport();