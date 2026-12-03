
let products = [];
const addProduct = () => {
    let name = document.getElementById("name").value;
    let price = Number(document.getElementById("price").value);
    let quantity = Number(document.getElementById("quantity").value);
    let category = document.getElementById("category").value;
    if (name == "" || price <= 0 || quantity <= 0) {
        return;
    }
    products.push({
        name: name,
        price: price,
        quantity: quantity,
        category: category
    });
alert(`${name} added successfully!`);
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
};
const generateInvoice = () => {
    let selectedCategory = document.getElementById("filterCategory").value;
    let minimumPrice = Number(document.getElementById("filterPrice").value);

    let filteredProducts = products.filter(product => {
        let categoryCheck = selectedCategory == "All" || product.category == selectedCategory;
        let priceCheck = minimumPrice == 0 || product.price >= minimumPrice;

        return categoryCheck && priceCheck;
    });

    let displayProducts = filteredProducts.map(product => {
        return {
            ...product,
            displayCategory: product.category + " Product"
        };
    });

    let subtotal = displayProducts.reduce((total, product) => {
        return total + product.price * product.quantity;
    }, 0);

    let discount = displayProducts.reduce((total, product) => {
        let amount = product.price * product.quantity;

        if (amount >= 500) {
            return total + amount * 0.10;
        }

        return total;
    }, 0);

    let finalAmount = subtotal - discount;

    let tableRows = displayProducts.map(product => {
        let total = product.price * product.quantity;

        return `
            <tr>
                <td>${product.name}</td>
                <td>Rs. ${product.price}</td>
                <td>${product.quantity}</td>
                <td>${product.displayCategory}</td>
                <td>Rs. ${total}</td>
            </tr>
        `;
    });

    document.getElementById("invoice").innerHTML = `
        <h2>Invoice</h2>

        <table>
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Category</th>
                <th>Total</th>
            </tr>

            ${tableRows}
        </table>

        <div class="summary">
            <h2>Invoice Summary</h2>
            <p>Number of Products: ${displayProducts.length}</p>
            <p>Subtotal: Rs. ${subtotal}</p>
            <p>Discount: Rs. ${discount}</p>
            <p class="total">Final Payable Amount: Rs. ${finalAmount}</p>
        </div>
    `;
};
