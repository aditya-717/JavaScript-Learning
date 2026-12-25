let stock = 50;
const quantity = 7;
let customers = 0;
while(stock>=quantity){
  stock = stock - quantity;
  customers++;
}
console.log(`Total customers served: ${customers}`);
console.log(`remaining stock: ${stock}`);