
// Home Order Button
function orderItem(coffeeName, price) {
    document.getElementById("coffee").value = coffeeName;

    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });

    alert(coffeeName + " selected! Price: ₹" + price);
}

// Customer Order Form
document.getElementById("orderForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let coffee = document.getElementById("coffee").value;

    if (name === "" || phone === "" || coffee === "") {
        alert("Please fill all the details!");
        return;
    }

    let prices = {
        "Espresso": 80,
        "Cappuccino": 120,
        "Cold Coffee": 100
    };

    alert(
        "Thank You " + name + "!\n\n" +
        "Your Order: " + coffee + "\n" +
        "Price: ₹" + prices[coffee] + "\n" +
        "Phone: " + phone + "\n\n" +
        "Your order has been received!"
    );

    document.getElementById("orderForm").reset();
});
