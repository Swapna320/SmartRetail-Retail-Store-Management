var cart = localStorage.getItem("cart");

if (cart === null) {
  document.getElementById("cartItems").innerHTML =
    "<p>Your cart is empty.</p>";
} else {
  cart = JSON.parse(cart);

  var subtotal = 0;
  var cartHTML = "";

  for (var i = 0; i < cart.length; i++) {
    cartHTML +=
      "<p>" + cart[i].name + " - ₹" + cart[i].price + "</p>";

    subtotal = subtotal + cart[i].price;
  }

  var tax = subtotal * 0.05;
  var total = subtotal + tax;

  document.getElementById("cartItems").innerHTML = cartHTML;
  document.getElementById("Subtotal").innerText = subtotal;
  document.getElementById("tax").innerText = tax.toFixed(2);
  document.getElementById("total").innerText = total.toFixed(2);
}
