// ----------------------
// Load Products
// ----------------------

function loadProducts() {

    fetch("/products")
    .then(res => res.json())
    .then(products => {

        let output = "";

        products.forEach(product => {

            output += `
            <div class="product-card">

                <h3>${product.name}</h3>

                <p><b>Price:</b> ₹${product.price}</p>

                <p>${product.description}</p>

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

                <button onclick="addToCart('${product.name}', ${product.price})">
                    Add to Cart
                </button>

            </div>
            `;

        });

        const productDiv = document.getElementById("products");

        if(productDiv){
            productDiv.innerHTML = output;
        }

    });

}

// ----------------------
// View Product
// ----------------------

function viewProduct(id){

    window.location.href = "product.html?id=" + id;

}

// ----------------------
// Add to Cart
// ----------------------

function addToCart(name,price){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name:name,
        price:price
    });

    localStorage.setItem("cart",JSON.stringify(cart));

    alert("Product Added Successfully");

}

// ----------------------
// Display Cart
// ----------------------

function loadCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let output = "";

    let total = 0;

    cart.forEach(item=>{

        total += item.price;

        output += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
        </tr>
        `;

    });

    if(document.getElementById("cartItems")){

        document.getElementById("cartItems").innerHTML = output;

        document.getElementById("total").innerHTML =
        "Total : ₹" + total;

    }

}

// ----------------------
// Register
// ----------------------

function registerUser(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    fetch("/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            username,
            password
        })

    })

    .then(res=>res.json())

    .then(data=>{

        alert(data.message);

        window.location.href="login.html";

    });

}

// ----------------------
// Login
// ----------------------

function loginUser(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    fetch("/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            username,
            password
        })

    })

    .then(res=>res.json())

    .then(data=>{

        if(data.success){

            localStorage.setItem("username",username);

            alert("Login Successful");

            window.location.href="index.html";

        }

        else{

            alert(data.message);

        }

    });

}

// ----------------------
// Checkout
// ----------------------

function checkout(){

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    let username =
    localStorage.getItem("username");

    if(cart.length==0){

        alert("Cart is Empty");

        return;

    }

    cart.forEach(item=>{

        fetch("/order",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                username:username,

                product:item.name,

                price:item.price

            })

        });

    });

    localStorage.removeItem("cart");

    alert("Order Placed Successfully");

    window.location.href="checkout.html";

}