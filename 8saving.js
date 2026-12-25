let saving = 2000;
const monthlySaving = 1500;
const target = 20000;
let months = 0;

while(saving<target){
  saving = saving + monthlySaving;
  months++;
}
console.log("it will take", months, "to reach ",target);