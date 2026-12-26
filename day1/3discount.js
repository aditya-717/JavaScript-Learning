let amount = 2000;
let discount;

if (amount >= 5000) {
    discount = amount * 0.20;
}
else if (amount >= 3000) {
    discount = amount * 0.10;
}
else if (amount >= 1000) {
    discount = amount * 0.05;
}
else {
    discount = 0;
}

const finalAmount = amount - discount;

console.log("Original amount:", amount);
console.log("Discount:", discount);
console.log("Final amount:", finalAmount);