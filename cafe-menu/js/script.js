let products = [
    {
        id : 1,
        name : "Maple Cloud Latte",
        price : 4.75,
        category : "Latte",
        available : true
    },

    {
        id : 2,
        name : "Midnight Mocha",
        price : 5.25,
        category : "Mocha",
        available : true
    },

    {
        id : 3,
        name : "Honey Oat Cappuccino",
        price : 4.95,
        category : "Cappuccino",
        available : false
    },

    {
        id : 4,
        name : "Citrus Cold Brew",
        price : 4.50,
        category : "Cold brew",
        available : true
    },

    {
        id : 5,
        name : "Vanilla Bean Flat White",
        price : 4.85,
        category : "Flat white",
        available : true
    }
]

const btn = document.getElementById("search-btn");
const filter = document.querySelector(".filter");
const items = document.querySelectorAll(".cards");
const noProduct = document.querySelector(".no-item")

btn.addEventListener("click", function() {
    const category = filter.value.trim().toLowerCase();
    let found = false;
    items.forEach((item) => {
        if(category === "") {
            item.style.display = "";
            found = true;
            noProduct.style.display = "none";
        }

        else if (category === item.dataset.category.toLowerCase()){
            item.style.display = "";
            noProduct.style.display = "none";
            found = true;
        }

        else
            item.style.display = "none";
    })

    if (found)
        noProduct.style.display = "none";
    else {
        noProduct.style.display = "block";
        noProduct.textContent = "No Products found!";
    }
})