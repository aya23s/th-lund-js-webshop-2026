// API och variabler:
const API_URL = "https://dummyjson.com/products";

let products = [];
let cart = [];

// hämta produkter från API:
async function fetchProducts() {
    const loadingMessage = document.getElementById("loading-message");
    const errorMessage = document.getElementById("error-message");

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
        errorMessage.textContent = "Could not load products. Please try again later... :(";
        errorMessage.hidden = false;
    }
    finally {
        loadingMessage.hidden = true;
    }
}

// visa produkterna:
function displayProducts(productList) {
    const productsContainer = document.getElementById("products");

    productsContainer.innerHTML = "";

    productList.forEach(product => {
        const productCard = document.createElement("article");

        // viktigt för att css för product-card ska fungera.
        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <img src="${product.thumbnail}" alt="${product.title}">
            <h2>${product.title}</h2>
            <p>Category: ${product.category}</p>
            <div class="product-bottom">
                <button class="add-to-cart">Add to cart</button>
                <p class="product-price">$${product.price}</p>
            </div>
        `;

        const addButton = productCard.querySelector(".add-to-cart");

        addButton.addEventListener("click", () => {
            addToCart(product);
        });

        productsContainer.appendChild(productCard);
    });
}

// filtering category features:
function filterProducts(category) {
    let filteredProducts = [...products];

    if (category !== "all") {
        filteredProducts = filteredProducts.filter(product => {
            return product.category === category;
        });
    }

    const sortValue = sortFilter.value;

    if (sortValue === "price-asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === "price-desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortValue === "title-asc") {
        filteredProducts.sort((a, b) => a.title.localeCompare(b.title, "sv"));
    } else if (sortValue === "title-desc") {
        filteredProducts.sort((a, b) => b.title.localeCompare(a.title, "sv"));
    }

    displayProducts(filteredProducts);
}

// shopping cart funktioner:
function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1
        });
    }

    console.log(cart);
    displayCart(cart);
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <p>Your shopping cart is empty.</p>
            </div>
        `;
    }

    cart.forEach(item => {
        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <div class="cart-product">
                <img src="${item.thumbnail}" alt="${item.title}">
                <div>
                    <h3>${item.title}</h3>
                    <p>Price: $${item.price}</p>
                </div>
            </div>

            <div class="cart-controls">
                <button class="decrease-quantity">-</button>
                <span>${item.quantity}</span>
                <button class="increase-quantity">+</button>
                <button class="remove-item">Remove</button>
            </div>
        `;
        
        const increaseButton = cartItem.querySelector(".increase-quantity");

        increaseButton.addEventListener("click", () => {
            increaseQuantity(item.id);
        });

        const decreaseButton = cartItem.querySelector(".decrease-quantity");

        decreaseButton.addEventListener("click", () => {
            decreaseQuantity(item.id);
        });

        const removeButton = cartItem.querySelector(".remove-item");

        removeButton.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(cartItem);
    });

    calculateTotal();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    alert("Thank you for your order! <3");

    cart = [];
    displayCart();
}

function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
        displayCart();
    }
}

function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item && item.quantity > 1) {
        item.quantity--;
        displayCart();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    displayCart();
}

// räkna ut totalpriset:
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    document.getElementById("cart-total").textContent = total.toFixed(2);
}

// öppna och stänga cart och filter:
function openCart() {
    displayCart();
    cartPanel.classList.add("open");
}

function closeCart() {
    cartPanel.classList.remove("open");
}

function openFilters() {
    filterPanel.classList.add("open");
}

function closeFilters() {
    filterPanel.classList.remove("open");
}

// hämta elementen från HTML:
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");


// shopping cart här:
const cartPanel = document.getElementById("cart");
const openCartButton = document.getElementById("open-cart");
const closeCartButton = document.getElementById("close-cart");
const orderButton = document.getElementById("order-button");

// filter här:
const filterPanel = document.getElementById("filter-panel");
const openFiltersButton = document.getElementById("open-filters");
const closeFiltersButton = document.getElementById("close-filters");

// event listeners:
categoryFilter.addEventListener("change", () => {
    filterProducts(categoryFilter.value);
});

sortFilter.addEventListener("change", () => {
    filterProducts(categoryFilter.value);
});

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
orderButton.addEventListener("click", placeOrder);

openFiltersButton.addEventListener("click", openFilters);
closeFiltersButton.addEventListener("click", closeFilters);

// hämta produkterna när sidan laddas:
fetchProducts();