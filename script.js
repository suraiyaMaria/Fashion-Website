function updateDateTime() {

    const now = new Date();

    // Date
    const dateOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("currentDate").innerHTML =
        now.toLocaleDateString("en-US", dateOptions);

    // Time
    document.getElementById("currentTime").innerHTML =
        now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);

// Search
function openSearch() {

    let search = prompt("Search here...");

    if (search) {
        alert("You searched for: " + search);
    }

}


// Login
function loginUser() {

    let email = prompt("Enter your Email:");

    let phone = prompt("Enter your Phone Number:");

    if (email && phone) {

        alert("Sign In Successful!");

    } else {

        alert("Please enter both Email and Phone Number.");

    }

}


// Cart
function showCart() {

    alert("🛒 Your Cart is Empty!");

}