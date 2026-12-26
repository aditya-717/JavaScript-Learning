let balance = 10000;
const rate = 0.05;
const years = 5;
for(let i=1; i<=years; i++){
  balance = balance + (balance * rate);
  console.log("year", i, "balance is: ", balance);
}
