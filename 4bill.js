let unit = 225;
let bill;
if(unit >200){
  bill = 100*3 + 100*5 + (unit-200) * 8;
}
else if(unit <200 && unit >100){
  let first100 = 100 * 3;
  let remaining = unit - 100;
  let next100 = remaining *5;
  bill = first100 + next100;
}
else{
  bill = unit *3
}
console.log("Total bill amount is:", bill);