/* =========================
   USER DATA (SIGN IN)
========================= */

// Open login popup
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

// Close login popup
function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

// Save user name & phone
function saveUser() {
    let name = document.getElementById("username").value;
    let phone = document.getElementById("userphone").value;

    if (name === "" || phone === "") {
        alert("Please enter name and phone number");
        return;
    }

    localStorage.setItem("userName", name);
    localStorage.setItem("userPhone", phone);

    alert("Signed in successfully");
    closeLogin();
}

/* =========================
   CART SYSTEM
========================= */

let cart = [];
let total = 0;

// Add item to cart
function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    total += price;

    document.getElementById("cartCount").innerText = cart.length;
    alert(itemName + " added to cart");
}

// Open / close cart
function toggleCart() {
    let cartModal = document.getElementById("cartModal");

    if (cartModal.style.display === "block") {
        cartModal.style.display = "none";
    } else {
        cartModal.style.display = "block";
        renderCart();
    }
}

// Show cart items
function renderCart() {
    let cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
        cartItems.innerHTML += `
            <li>
                ${cart[i].name} - Rs.${cart[i].price}
                <button onclick="removeItem(${i})">❌</button>
            </li>
        `;
    }

    document.getElementById("totalPrice").innerText = total;
}

// Remove item
function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);

    document.getElementById("cartCount").innerText = cart.length;
    renderCart();
}
function changeImage(productId, src) {
    document.getElementById(`main-img-${productId}`).src = src;
}
function changeImage1(productId, src) {
    document.getElementById(`main-img-${productId}`).src = src;
}

/* =========================
   ORDER VIA WHATSAPP
========================= */

function checkout() {
    let name = localStorage.getItem("userName");
    let phone = localStorage.getItem("userPhone");
    let address = document.getElementById("userAddress").value;

    if (!name || !phone) {
        alert("Please Sign In first");
        return;
    }

    if (address === "") {
        alert("Please enter delivery address");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty");
        return;
    }

    let message =
        "Order from Raheelas Collection\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Address: " + address + "\n\n";

    for (let i = 0; i < cart.length; i++) {
        message += cart[i].name + " - Rs." + cart[i].price + "\n";
    }

    message += "\nTotal: Rs." + total;

    window.open(
        "https://wa.me/923360033511?text=" + encodeURIComponent(message),
        "_blank"
    );
}
