console.log("hey");

const logo = document.querySelector(".logo");
const mobileNav = document.querySelector(".mobile-nav");
const addData = document.querySelector(".head-data"); // container

logo.addEventListener("click", () => {
    mobileNav.classList.toggle("mobile-nav-active");
});

let product = [];

const showData = () => {
    addData.innerHTML = ""; // clear old data

    product.forEach(data => {
        const orderCard = document.createElement("div");
        orderCard.classList.add("project");

        orderCard.innerHTML = `
            <img src="${data.image}" alt="">
            <h3>${data.title}</h3>
            <p>${data.description}</p>
        `;

        addData.append(orderCard); // ✅ correct
    });
};

const initApp = () => {
    fetch("y.json")
        .then(response => response.json())
        .then(data => {
            product = data;
            showData();
        })
        .catch(err => console.error("Error:", err));
};

initApp();
