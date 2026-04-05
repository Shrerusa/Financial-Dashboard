const ctx = document.getElementById('myChart');
const getGradient = (ctx, chartArea) => {
    let gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    gradient.addColorStop(0.9, 'rgba(21, 123, 248, 0.2)');
    gradient.addColorStop(0, 'transparent');
    return gradient;
};

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
        datasets: [{
            data: [3, 2, 5, 4, 19, 20, 17, 15, 21],
            borderWidth: 2,
            borderColor: '#157bf8',
            lineTension: 0.8,
            fill: true,
            backgroundColor: (context) => {
                const chart = context.chart;
                const { ctx, chartArea } = chart;
                if (!chartArea) return;
                return getGradient(ctx, chartArea);
            },
        }
        ],
    },
    options: {
        responsive: false,
        scales: {
            y: { beginAtZero: true, }
        },
        plugins: {
            legend: {
                display: false,
            },
        },
    },
});

/* Transactions */
const transactions = [
    {
        status: 1,
        name: "Aish Vasek",
        image: "./assets/ippb.png",
        email: "aish@example.com",
        data: new Date().toLocaleDateString(),
        amount: "₹2,000",
    },
    {
        status: 2,
        name: "Rohan Gora",
        image: "./assets/gpay.png",
        email: "rohan@example.com",
        data: new Date().toLocaleDateString(),
        amount: "₹1,500",
    },
    {
        status: 1,
        name: "Priya Sharma",
        image: "./assets/paypal.png",
        email: "priya@example.com",
        data: new Date().toLocaleDateString(),
        amount: "₹3,000",
    },
    {
        status: 0,
        name: "Anikat Singh",
        image: "./assets/phonepay.png",
        email: "anikat@example.com",
        data: new Date().toLocaleDateString(),
        amount: "₹2,500",
    },
];

const shortenTextFormatter = (text, maxlength) => text.length > maxlength ?  "..." + text.slice(-maxlength) : text;

/* Output Transactions */
transactions.forEach((data) => {

    let status = data.status === 1 ? "Success" : data.status === 0 ? "Failed" : "Processing";

    document.querySelector(".transactions table tbody").insertAdjacentHTML("beforeend", `
        <tr>
            <td >
            <div class="profile">
            <img src="${data.image}" alt="${data.name}" width="30" height="30">
            </div>
            </td>
            <td title="${data.name}" >${data.name}</td>
            <td class="minimize">${data.data}</td>
            <td title="${data.email}" class="minimize">${shortenTextFormatter(data.email, 11)}</td>
            <td title="${data.amount}">${data.amount}</td>
            <td>
            <div class=${status}>
                ${status}
            </div>
            </td>
        </tr>

    `)
});


/* Theme Switching */
const themeSwitch = document.getElementById("theme-switch");
const html = document.firstElementChild;

themeSwitch.onclick = () => {
    html.classList.toggle("dark");
};