let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${index + 1}. ${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add products to your cart!");
        return;
    }

    alert("Your grocery order has been placed successfully!");

    clearCart();
}

function clearCart() {
    cart = [];
    total = 0;
    updateCart();
}
