const cart = [];
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast"));

// Each "Add to Cart" click updates the badge, modal list, total and toast
document.querySelectorAll(".add-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    cart.push(price);

    // Badge counter
    document.getElementById("cartCount").textContent = cart.length;

    // Item in the modal list
    const item = document.createElement("li");
    item.className = "list-group-item";
    item.textContent = name + " - RM " + price.toFixed(2);
    document.getElementById("cartList").appendChild(item);

    // Total
    const total = cart.reduce((sum, value) => sum + value, 0);
    document.getElementById("cartTotal").textContent = total.toFixed(2);

    // Toast
    document.getElementById("toastText").textContent = name + " added to cart.";
    toast.show();
  });
});