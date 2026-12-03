// let products = [];

// const addProduct = () => {
//     let name = document.getElementById("name").value;
//     let price = Number(document.getElementById("price").value);
//     let quantity = Number(document.getElementById("quantity").value);
//     let category = document.getElementById("category").value;

//     if (name == "" || price <= 0 || quantity <= 0) {
//         alert("Please enter valid product details");
//         return;
//     }

//     products.push({
//         name: name,
//         price: price,
//         quantity: quantity,
//         category: category
//     });

//     document.getElementById("name").value = "";
//     document.getElementById("price").value = "";
//     document.getElementById("quantity").value = "";

//     alert("Product added");
// };

// const generateInvoice = () => {
//     let selectedCategory = document.getElementById("filterCategory").value;
//     let minimumPrice = Number(document.getElementById("filterPrice").value);

//     let filteredProducts = products.filter(product => {
//         let categoryCheck = selectedCategory == "All" || product.category == selectedCategory;
//         let priceCheck = minimumPrice == 0 || product.price >= minimumPrice;

//         return categoryCheck && priceCheck;
//     });

//     let categoryLabels = filteredProducts.map(product => {
//         return {
//             ...product,
//             displayCategory: product.category + " Product"
//         };
//     });

//     let subtotal = categoryLabels.reduce((total, product) => {
//         return total + (product.price * product.quantity);
//     }, 0);

//     let discount = categoryLabels.reduce((total, product) => {
//         let amount = product.price * product.quantity;

//         if (amount >= 500) {
//             return total + amount * 0.10;
//         }

//         return total;
//     }, 0);

//     let finalAmount = subtotal - discount;

//     let tableRows = categoryLabels.map(product => {
//         let total = product.price * product.quantity;

//         return `
//             <tr>
//                 <td>${product.name}</td>
//                 <td>Rs. ${product.price}</td>
//                 <td>${product.quantity}</td>
//                 <td>${product.displayCategory}</td>
//                 <td>Rs. ${total}</td>
//             </tr>
//         `;
//     }).join("");

//     document.getElementById("invoice").innerHTML = `
//         <h2>Invoice</h2>

//         <table>
//             <tr>
//                 <th>Product</th>
//                 <th>Price</th>
//                 <th>Quantity</th>
//                 <th>Category</th>
//                 <th>Total</th>
//             </tr>

//             ${tableRows}
//         </table>

//         <div class="summary">
//             <h2>Invoice Summary</h2>
//             <p>Number of Products: ${categoryLabels.length}</p>
//             <p>Subtotal: Rs. ${subtotal.toFixed(2)}</p>
//             <p>Discount: Rs. ${discount.toFixed(2)}</p>
//             <p class="total">Final Payable Amount: Rs. ${finalAmount.toFixed(2)}</p>
//         </div>
//     `;
// };

function checkPayment(amount) {
return new Promise(function(resolve, reject) {
if (amount >= 500) {
resolve (`Payment of ${amount} successful`);
} else {
reject(`Payment of ${amount} failed`);
}
});
}
function checkCoupon (code) {
return new Promise(function(resolve, reject) {
if (code === "SAVE10") {
resolve("Coupon applied");
} else {
reject("Invalid coupon");
}
});
}
async function processorder() {
let results = await Promise.allSettled([
checkPayment(600), checkCoupon ("ABC") ]);
console.log(results);
}
processorder();


async function User(){
    try{
 let response=await fetch("https://jsonplaceholder.typicode.com/users");
let data=await response.json();
console.log(data);
    }
   catch(error){
console.log(data);
   }

}
User();


async function Users() {
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
  let users = await response.json();
  console.log("Original users:", users.length);
  let newUser = {
    id: 11,
    name: "Huzaifa Arshad"
  };
  users.push(newUser);
  console.log("After adding new user:", users);
  users[1].name = "Abdul Mateen";
  console.log("After updating user 2:", users[1]);
}
Users();