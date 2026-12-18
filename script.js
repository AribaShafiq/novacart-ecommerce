
// ===================================
// NOVACART - PRODUCT COLLECTION
// ===================================

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "headphones",
        price: 5499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Premium Headphones",
        category: "headphones",
        price: 6999,
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
    },
    {
        id: 3,
        name: "Bluetooth Earbuds",
        category: "headphones",
        price: 3499,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "smartwatches",
        price: 8999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 5,
        name: "Digital Smart Watch",
        category: "smartwatches",
        price: 7499,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600"
    },
    {
        id: 6,
        name: "Fitness Watch",
        category: "smartwatches",
        price: 5999,
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600"
    },
    {
        id: 7,
        name: "Gaming Keyboard",
        category: "keyboards",
        price: 4500,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 8,
        name: "Mechanical Keyboard",
        category: "keyboards",
        price: 7999,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=600"
    },
    {
        id: 9,
        name: "Wireless Keyboard",
        category: "keyboards",
        price: 3999,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        category: "speakers",
        price: 3999,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 11,
        name: "Portable Speaker",
        category: "speakers",
        price: 4999,
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600"
    },
    {
        id: 12,
        name: "Premium Speaker",
        category: "speakers",
        price: 8999,
        image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600"
    },
    {
        id: 13,
        name: "Wireless Mouse",
        category: "accessories",
        price: 2499,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
    },
    {
        id: 14,
        name: "Gaming Mouse",
        category: "accessories",
        price: 3499,
        image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=600"
    },
    {
        id: 15,
        name: "Power Bank",
        category: "accessories",
        price: 3999,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600"
    },
    {
        id: 16,
        name: "USB-C Charger",
        category: "accessories",
        price: 1999,
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600"
    },
    {
        id: 17,
        name: "Laptop Stand",
        category: "accessories",
        price: 2999,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600"
    },
    {
        id: 18,
        name: "Wireless Earbuds",
        category: "headphones",
        price: 4499,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600"
    }

    ,
    {
        id: 19,
        name: "Elegant Handbag",
        category: "bags",
        price: 3499,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 20,
        name: "Ladies Shoulder Bag",
        category: "bags",
        price: 4299,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600"
    },
    {
        id: 21,
        name: "Classic Tote Bag",
        category: "bags",
        price: 2999,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600"
    },
    {
        id: 22,
        name: "Luxury Crossbody Bag",
        category: "bags",
        price: 4999,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600"
    },
    {
        id: 23,
        name: "Elegant Necklace",
        category: "jewellery",
        price: 1999,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600"
    },
    {
        id: 24,
        name: "Golden Earrings",
        category: "jewellery",
        price: 1499,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600"
    },
    {
        id: 25,
        name: "Fashion Bracelet",
        category: "jewellery",
        price: 999,
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600"
    },
    {
        id: 26,
        name: "Jewellery Set",
        category: "jewellery",
        price: 2499,
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600"
    },
    {
        id: 27,
        name: "Matte Lipstick Set",
        category: "makeup",
        price: 1799,
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"
    },
    {
        id: 28,
        name: "Makeup Palette",
        category: "makeup",
        price: 2499,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"
    },
    {
        id: 29,
        name: "Beauty Foundation",
        category: "makeup",
        price: 1999,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600"
    },
    {
        id: 30,
        name: "Makeup Brush Set",
        category: "makeup",
        price: 1299,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
    },
    {
        id: 31,
        name: "Classic Winter Coat",
        category: "coats",
        price: 6999,
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600"
    },
    {
        id: 32,
        name: "Women's Long Coat",
        category: "coats",
        price: 7999,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600"
    },
    {
        id: 33,
        name: "Stylish Wool Coat",
        category: "coats",
        price: 8499,
       image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600"
    },
    {
        id: 34,
        name: "Elegant Beige Coat",
        category: "coats",
        price: 7499,
       image: "https://sowears.net/cdn/shop/files/Untitleddesign_49_800x.jpg?v=1761390741"
    }


];


// ===================================
// PRICE FORMAT
// ===================================

function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}


// ===================================
// SHOW FEATURED PRODUCTS ON HOME PAGE
// ===================================


function displayProducts(container, productList) {

    if (!container) return;

    container.innerHTML = productList.map(product => `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${formatPrice(product.price)}
                </p>

                <button class="add-cart-btn"
                    onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>

        </div>

    `).join("");

}


// Home page: Show first 3 products
const featuredContainer = document.getElementById("featured-products");

displayProducts(featuredContainer, products.slice(0, 3));


// Shop page: Show all 18 products
const shopContainer = document.getElementById("shop-products");

displayProducts(shopContainer, products);


// ===================================
// SHOPPING CART
// ===================================

let cart = JSON.parse(localStorage.getItem("novacart-cart")) || [];

function addToCart(productId) {
    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    localStorage.setItem("novacart-cart", JSON.stringify(cart));

    updateCartCount();

    const cartButton = document.querySelector(".cart-message");

    if (cartButton) {
        cartButton.textContent = "Added to Cart ✓";
        setTimeout(() => {
            cartButton.textContent = "";
        }, 1500);
    }
}



// ===================================
// UPDATE CART NUMBER
// ===================================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.textContent = totalItems;

    }

}

updateCartCount();

// ===================================
// SHOP PAGE SEARCH AND CATEGORY FILTER
// ===================================

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const noProducts = document.getElementById("no-products");

function filterProducts() {

    if (!searchInput || !categoryFilter) return;

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

   
const urlCategory = new URLSearchParams(window.location.search).get("category");

const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText);

    let matchesCategory = selectedCategory === "all" || product.category === selectedCategory;

    if (urlCategory === "tech") {
        matchesCategory = ["headphones", "smartwatches", "keyboards", "speakers", "accessories"].includes(product.category);
    }

    if (urlCategory === "women") {
        matchesCategory = ["bags", "jewellery", "makeup", "coats"].includes(product.category);
    }

    return matchesSearch && matchesCategory;
});

    displayProducts(
        document.getElementById("shop-products"),
        filteredProducts
    );

    if (noProducts) {
        noProducts.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }

}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// Open the selected collection from the homepage
const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get("category");

if (selectedCategory && categoryFilter) {
    categoryFilter.value = selectedCategory;
    filterProducts();
}


// DISPLAY SHOPPING CART

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
        cartTotal.textContent = "Rs. 0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const subtotal = product.price * item.quantity;
        total += subtotal;

        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h3>${product.name}</h3>
                    <p>${formatPrice(product.price)}</p>
                    <button onclick="changeQuantity(${product.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                    <button onclick="removeFromCart(${product.id})">Remove</button>
                </div>
                <strong>${formatPrice(subtotal)}</strong>
            </div>
        `;
    }).join("");

    cartTotal.textContent = formatPrice(total);
}

function changeQuantity(productId, change) {
    const item = cart.find(p => p.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== productId);
    }

    localStorage.setItem("novacart-cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);

    localStorage.setItem("novacart-cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

displayCart();

// CHECKOUT ORDER SUMMARY

function displayCheckout() {
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutTotal = document.getElementById("checkout-total");

    if (!checkoutItems || !checkoutTotal) return;

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutTotal.textContent = "Rs. 0";
        return;
    }

    let total = 0;

    checkoutItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const subtotal = product.price * item.quantity;
        total += subtotal;

        return `
            <div class="checkout-product">
                <p>${product.name} × ${item.quantity}</p>
                <strong>${formatPrice(subtotal)}</strong>
            </div>
        `;
    }).join("");

    checkoutTotal.textContent = formatPrice(total);
}

displayCheckout();

// SEND CUSTOMER ORDER TO FORMSPREE

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    const orderDetails = document.createElement("input");
    orderDetails.type = "hidden";
    orderDetails.name = "Order Details";
    checkoutForm.appendChild(orderDetails);

    const orderAmount = document.createElement("input");
    orderAmount.type = "hidden";
    orderAmount.name = "Total Amount";
    checkoutForm.appendChild(orderAmount);

    checkoutForm.addEventListener("submit", function(event) {

        if (cart.length === 0) {
            event.preventDefault();
            alert("Your cart is empty. Please add products first.");
            return;
        }

        const order = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return product
                ? `${product.name} x ${item.quantity} = ${formatPrice(product.price * item.quantity)}`
                : "";
        }).filter(Boolean);

        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);
            return sum + (product ? product.price * item.quantity : 0);
        }, 0);

        orderDetails.value = order.join("\n");
        orderAmount.value = formatPrice(total);
    });
}

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
        window.location.href = "checkout.html";
    });
}


