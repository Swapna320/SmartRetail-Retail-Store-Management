function addToCart(productName, price) {
  alert(productName + " added to cart!");

  // get existing cart
  var cart = localStorage.getItem("cart");

  if (cart === null) {
    cart = [];
  } else {
    cart = JSON.parse(cart);
  }

  // add product
  cart.push({
    name: productName,
    price: price
  });

  // save back
  localStorage.setItem("cart", JSON.stringify(cart));
}
