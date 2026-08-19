// ==================== ELEMENTS ====================

const sizeSelect = document.querySelector(".pizza-size");
const quantitySelect = document.querySelector(".pizza-quantity");

const margheritaOrder = document.querySelector("#margheritaOrder");
const pepperoniOrder = document.querySelector("#pepperoniOrder");
const chickenOrder = document.querySelector("#chickenOrder");
const vegetarianOrder = document.querySelector("#vegetarianOrder");
const seafoodOrder = document.querySelector("#seafoodOrder");
const beefOrder = document.querySelector("#beefOrder");
const fourCheeseOrder = document.querySelector("#fourCheeseOrder");


// ==================== PRICES ====================

const margheritaPrice = document.querySelector("#margheritaPrice");
const pepperoniPrice = document.querySelector("#pepperoniPrice");
const chickenPrice = document.querySelector("#chickenPrice");
const vegetarianPrice = document.querySelector("#vegetarianPrice");
const seafoodPrice = document.querySelector("#seafoodPrice");
const beefPrice = document.querySelector("#beefPrice");
const fourCheesePrice = document.querySelector("#fourCheesePrice");


// ==================== CART ====================

let cart = [];

const cartCountElement = document.querySelector("#cartCount");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");

const cartIcon = document.querySelector(".cart");
const cartModal = document.querySelector("#cartModal");
const closeCart = document.querySelector("#closeCart");
const checkoutButton = document.querySelector("#checkoutButton");
const clearCart = document.querySelector("#clearCart");
const customerModal = document.querySelector("#customerModal");
const closeCustomer = document.querySelector("#closeCustomer");
const sendOrder = document.querySelector("#sendOrder");
closeCustomer.addEventListener("click", function() {

    customerModal.style.display = "none";

});
sendOrder.addEventListener("click", function() {

    const name = document.querySelector("#customerName").value.trim();
    const phone = document.querySelector("#customerPhone").value.trim();
    const address = document.querySelector("#customerAddress").value.trim();

    if (name === "" || phone === "" || address === "") {
        alert("Please fill in all your information.");
        return;
    }

    let message = "Hello, I want to order:%0A%0A";

    message += "Customer Name: " + name + "%0A";
    message += "Phone: " + phone + "%0A";
    message += "Address: " + address + "%0A%0A";

    let total = 0;

    cart.forEach(function(item) {

        message += item.name + "%0A";
        message += "Size: " + item.size + "%0A";
        message += "Quantity: " + item.quantity + "%0A";
        message += "Price: " + item.price + " EGP%0A%0A";

        total += item.price;
    });

    message += "Total: " + total + " EGP";

    const whatsappURL =
        "https://wa.me/201270677048?text=" + message;

    window.open(whatsappURL, "_blank");

});


// ==================== PRICE FUNCTION ====================

function getPrice(size, prices) {

    if (size === "Small") {
        return prices.small;
    }

    if (size === "Medium") {
        return prices.medium;
    }

    return prices.large;
}


// ==================== MARGHERITA ====================

function updateMargheritaPrice() {

    const price = getPrice(sizeSelect.value, {
        small: 100,
        medium: 120,
        large: 150
    });

    const quantity = Number(quantitySelect.value);

    margheritaPrice.textContent = (price * quantity) + " EGP";
}

sizeSelect.addEventListener("change", updateMargheritaPrice);
quantitySelect.addEventListener("change", updateMargheritaPrice);


// ==================== PEPPERONI ====================

const pepperoniSize = document.querySelector("#pepperoniSize");
const pepperoniQuantity = document.querySelector("#pepperoniQuantity");

function updatePepperoniPrice() {

    const price = getPrice(pepperoniSize.value, {
        small: 130,
        medium: 150,
        large: 180
    });

    const quantity = Number(pepperoniQuantity.value);

    pepperoniPrice.textContent = (price * quantity) + " EGP";
}

pepperoniSize.addEventListener("change", updatePepperoniPrice);
pepperoniQuantity.addEventListener("change", updatePepperoniPrice);


// ==================== CHICKEN ====================

const chickenSize = document.querySelector("#chickenSize");
const chickenQuantity = document.querySelector("#chickenQuantity");

function updateChickenPrice() {

    const price = getPrice(chickenSize.value, {
        small: 140,
        medium: 160,
        large: 190
    });

    const quantity = Number(chickenQuantity.value);

    chickenPrice.textContent = (price * quantity) + " EGP";
}

chickenSize.addEventListener("change", updateChickenPrice);
chickenQuantity.addEventListener("change", updateChickenPrice);


// ==================== VEGETARIAN ====================

const vegetarianSize = document.querySelector("#vegetarianSize");
const vegetarianQuantity = document.querySelector("#vegetarianQuantity");

function updateVegetarianPrice() {

    const price = getPrice(vegetarianSize.value, {
        small: 120,
        medium: 140,
        large: 170
    });

    const quantity = Number(vegetarianQuantity.value);

    vegetarianPrice.textContent = (price * quantity) + " EGP";
}

vegetarianSize.addEventListener("change", updateVegetarianPrice);
vegetarianQuantity.addEventListener("change", updateVegetarianPrice);


// ==================== SEAFOOD ====================

const seafoodSize = document.querySelector("#seafoodSize");
const seafoodQuantity = document.querySelector("#seafoodQuantity");

function updateSeafoodPrice() {

    const price = getPrice(seafoodSize.value, {
        small: 160,
        medium: 180,
        large: 210
    });

    const quantity = Number(seafoodQuantity.value);

    seafoodPrice.textContent = (price * quantity) + " EGP";
}

seafoodSize.addEventListener("change", updateSeafoodPrice);
seafoodQuantity.addEventListener("change", updateSeafoodPrice);


// ==================== BEEF ====================

const beefSize = document.querySelector("#beefSize");
const beefQuantity = document.querySelector("#beefQuantity");

function updateBeefPrice() {

    const price = getPrice(beefSize.value, {
        small: 150,
        medium: 170,
        large: 200
    });

    const quantity = Number(beefQuantity.value);

    beefPrice.textContent = (price * quantity) + " EGP";
}

beefSize.addEventListener("change", updateBeefPrice);
beefQuantity.addEventListener("change", updateBeefPrice);


// ==================== FOUR CHEESE ====================

const fourCheeseSize = document.querySelector("#fourCheeseSize");
const fourCheeseQuantity = document.querySelector("#fourCheeseQuantity");

function updateFourCheesePrice() {

    const price = getPrice(fourCheeseSize.value, {
        small: 150,
        medium: 170,
        large: 200
    });

    const quantity = Number(fourCheeseQuantity.value);

    fourCheesePrice.textContent = (price * quantity) + " EGP";
}

fourCheeseSize.addEventListener("change", updateFourCheesePrice);
fourCheeseQuantity.addEventListener("change", updateFourCheesePrice);


// ==================== CART DISPLAY ====================

function updateCartCount() {

    let count = 0;

    cart.forEach(function(item) {
        count += item.quantity;
    });

    cartCountElement.textContent = count;
}


function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        total += item.price;

        const cartItem = document.createElement("div");

        cartItem.innerHTML = `
            <div class="cart-item">

                <h3>${item.name}</h3>

                <p>Size: ${item.size}</p>

                <div style="
                    margin-top: 10px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                ">

                    <span style="color: #aaa;">Quantity:</span>

                    <button
                        onclick="decreaseQuantity(${index})"
                        style="margin: 0; padding: 5px 10px;"
                    >
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button
                        onclick="increaseQuantity(${index})"
                        style="margin: 0; padding: 5px 10px;"
                    >
                        +
                    </button>

                </div>

                <p class="item-price">
                    ${item.price} EGP
                </p>

                <button
                    onclick="removeFromCart(${index})"
                    style="
                        margin-top: 10px;
                        padding: 8px 15px;
                        background: #d32f2f;
                        font-size: 13px;
                    "
                >
                    🗑️ Remove
                </button>

            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = total + " EGP";

    updateCartCount();
}
function increaseQuantity(index) {

    if (cart[index].quantity >= 5) {
        return;
    }

    const unitPrice = cart[index].unitPrice;

    cart[index].quantity++;

    cart[index].price =
        unitPrice * cart[index].quantity;

    displayCart();
}


function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        const unitPrice = cart[index].unitPrice;

        cart[index].quantity--;

        cart[index].price =
            unitPrice * cart[index].quantity;

        displayCart();
    }
}


function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}


// ==================== ADD TO CART ====================

function addToCart(name, size, quantity, totalPrice) {

    const unitPrice = totalPrice / quantity;

    cart.push({
        name: name,
        size: size,
        quantity: quantity,
        unitPrice: unitPrice,
        price: totalPrice
    });

    displayCart();

    cartModal.style.display = "flex";
}


// ==================== MARGHERITA ORDER ====================

margheritaOrder.addEventListener("click", function() {

    const size = sizeSelect.value;
    const quantity = Number(quantitySelect.value);
    const price = Number(
        margheritaPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Margherita Pizza",
        size,
        quantity,
        price
    );
});


// ==================== PEPPERONI ORDER ====================

pepperoniOrder.addEventListener("click", function() {

    const size = pepperoniSize.value;
    const quantity = Number(pepperoniQuantity.value);
    const price = Number(
        pepperoniPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Pepperoni Pizza",
        size,
        quantity,
        price
    );
});


// ==================== CHICKEN ORDER ====================

chickenOrder.addEventListener("click", function() {

    const size = chickenSize.value;
    const quantity = Number(chickenQuantity.value);
    const price = Number(
        chickenPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Chicken Pizza",
        size,
        quantity,
        price
    );
});


// ==================== VEGETARIAN ORDER ====================

vegetarianOrder.addEventListener("click", function() {

    const size = vegetarianSize.value;
    const quantity = Number(vegetarianQuantity.value);
    const price = Number(
        vegetarianPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Vegetarian Pizza",
        size,
        quantity,
        price
    );
});


// ==================== SEAFOOD ORDER ====================

seafoodOrder.addEventListener("click", function() {

    const size = seafoodSize.value;
    const quantity = Number(seafoodQuantity.value);
    const price = Number(
        seafoodPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Seafood Pizza",
        size,
        quantity,
        price
    );
});


// ==================== BEEF ORDER ====================

beefOrder.addEventListener("click", function() {

    const size = beefSize.value;
    const quantity = Number(beefQuantity.value);
    const price = Number(
        beefPrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Beef Pizza",
        size,
        quantity,
        price
    );
});


// ==================== FOUR CHEESE ORDER ====================

fourCheeseOrder.addEventListener("click", function() {

    const size = fourCheeseSize.value;
    const quantity = Number(fourCheeseQuantity.value);
    const price = Number(
        fourCheesePrice.textContent.replace(" EGP", "")
    );

    addToCart(
        "Four Cheese Pizza",
        size,
        quantity,
        price
    );
});


// ==================== CART OPEN / CLOSE ====================

cartIcon.addEventListener("click", function() {

    cartModal.style.display = "flex";

    displayCart();
});


closeCart.addEventListener("click", function() {

    cartModal.style.display = "none";
});


cartModal.addEventListener("click", function(event) {

    if (event.target === cartModal) {

        cartModal.style.display = "none";
    }
});


// ==================== WHATSAPP CHECKOUT ====================

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    const customerOrderSummary =
        document.querySelector("#customerOrderSummary");

    const customerTotal =
        document.querySelector("#customerTotal");

    customerOrderSummary.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        total += item.price;

        const orderItem = document.createElement("div");

        orderItem.className = "customer-order-item";

        orderItem.innerHTML = `
            <p>
                <strong>${item.name}</strong>
            </p>

            <p>
                Size: ${item.size}
            </p>

            <p>
                Quantity: ${item.quantity}
            </p>

            <p>
                Price: ${item.price} EGP
            </p>
        `;

        customerOrderSummary.appendChild(orderItem);

    });

    customerTotal.textContent = total + " EGP";

    customerModal.style.display = "flex";

});


// ==================== INITIAL PRICES ====================

updateMargheritaPrice();
updatePepperoniPrice();
updateChickenPrice();
updateVegetarianPrice();
updateSeafoodPrice();
updateBeefPrice();
updateFourCheesePrice();
// ==================== PIZZA SEARCH ====================

const pizzaSearch = document.querySelector("#pizzaSearch");
const pizzaCards = document.querySelectorAll(".pizza-card");
const noPizzaFound = document.querySelector("#noPizzaFound");

pizzaSearch.addEventListener("input", function () {

    const searchValue = pizzaSearch.value.toLowerCase();

    let foundPizza = false;

    pizzaCards.forEach(function (card) {

        const pizzaName = card.querySelector("h3").textContent.toLowerCase();

        if (pizzaName.includes(searchValue)) {

            card.style.display = "";
            foundPizza = true;

        } else {

            card.style.display = "none";

        }

    });

    if (foundPizza) {

        noPizzaFound.style.display = "none";

    } else {

        noPizzaFound.style.display = "block";

    }

});
clearCart.addEventListener("click", function() {

    if (cart.length === 0) {
        return;
    }

    const confirmClear = confirm(
        "Are you sure you want to clear your cart?"
    );

    if (confirmClear) {

        cart = [];

        displayCart();

    }

});