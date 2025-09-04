document.addEventListener("DOMContentLoaded", () => {
    let products = JSON.parse(localStorage.getItem("products")) || [];
    let productID = localStorage.getItem("productID");
    let productDetails = document.getElementById("productDetails");

    if (products.length > 0 && productID) {
        let selectedProduct = products.find((v) => v.id == productID);

        if (selectedProduct) {
            let starRating = "⭐".repeat(Math.round(selectedProduct.rating));

            productDetails.innerHTML = `
                <img src="${selectedProduct.images[0]}" alt="Product Image" height="500" width="500" />
                <div id="info">
                    <h1 id="title">${selectedProduct.title}</h1>
                    <h2 id="price">Price: ₹${selectedProduct.price * 80}</h2>
                    <p id="desc">${selectedProduct.description}</p>
                    <h2 id="rate">${selectedProduct.rating}</h2>
                    <h2 id="star">${starRating}</h2>
                    <div id="reviews">
                        <h3>Customer Reviews:</h3>
                        <ul>
                            ${selectedProduct.reviews.map(v => `<li>${v.comment}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <button id="addToCartBtn">🛒 Add to Cart</button>
                <button id="backtohome">🏠 Back to Home</button>
            `;

            // Back to home
            document.getElementById("backtohome").addEventListener("click", () => {
                window.location.href = "Home.html";
            });

            // Add to cart
            document.getElementById("addToCartBtn").addEventListener("click", () => {
                addToCart(selectedProduct);
                window.location.href = "Cart.html"; // Redirect to cart after adding
            });

        } else {
            productDetails.innerHTML = "<h1>Product details not found</h1>";
        }
    } else {
        productDetails.innerHTML = "<h1>Product not found</h1>";
    }
});

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("Cart")) || [];
    cart.push(product); // Add selected product
    localStorage.setItem("cart", JSON.stringify(cart)); // Save updated cart
    alert("Product added to cart!");
}
