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

let results = await Promise.allsettled([

checkPayment(600), checkCoupon ("ABC") ]);

console.log(results);

}
processorder();