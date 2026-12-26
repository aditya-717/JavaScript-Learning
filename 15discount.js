/*function calculateDiscount(price,discount=10){
  return price-(price*discount/100);
}

console.log(calculateDiscount(1000));
console.log(calculateDiscount(2000, 20));*/

const calculateDiscount = (price,discount=10)=>
 price-(price*discount/100);

console.log(calculateDiscount(1000));
console.log(calculateDiscount(2000, 20));