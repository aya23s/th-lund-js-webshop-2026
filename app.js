const API_URL = "https://dummyjson.com/products";

let products = [];

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not fetch products");
        }

        const data = await response.json();

        products = data.products;
        console.log(products);
        displayProducts(products);
    } 
    catch (error) {
        console.error("Error:", error);
    }
}

function displayProducts(productList) {
    const productsContainer = document.getElementById("products");

    productsContainer.innerHTML = "";

    productList.forEach(product => {
        const productCard = document.createElement("div");

        // viktigt för att css för product-card she fungera.
        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h2>${product.title}</h2>
            <p>Category: ${product.category}</p>
            <p>Price: $${product.price}</p>
        `;

        productsContainer.appendChild(productCard);
    });
}

// catagory feature:
function filterProducts(category) {
    if (category === "all") {
        displayProducts(products);
    }
    else {
        const filteredProducts = products.filter(product => {
            return product.category === category;
        });

        displayProducts(filteredProducts);
    }
}

const categoryFilter = document.getElementById("category-filter");

categoryFilter.addEventListener("change", () => {
    filterProducts(categoryFilter.value);
});

fetchProducts();