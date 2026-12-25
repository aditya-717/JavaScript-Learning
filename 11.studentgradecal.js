let name = 'cristanio ronaldo';
let english = 55;
let maths = 18;
let science = 82;
let computer = 15;
let physics = 100;

console.log(`name: ${name}`)
if(english<0||english>100 || maths < 0 || maths > 100 ||
    science < 0 || science > 100 ||
    computer < 0 || computer > 100 ||
    physics < 0 || physics > 100){
  console.log(`invalid marks.`)
}
else{
  let marks = (english + maths + science + computer + physics);
  let percentage = (marks/500*100);
console.log(`Total marks: ${marks}/500`);
console.log(`Percentage: ${percentage}%`);
if(english>=33 && science>=33 && computer >=33 && maths>=33 && physics >=33){ 
  console.log(`PASS`);
   if(percentage>=80){
  console.log(`grade A`)
  }
  else if(percentage>=60){
  console.log(`grade B`)
  }
  else if(percentage>=33){
  console.log(`grade C`)
  }
}
else{
  console.log(`FAIL`);
  console.log(`grade F`)
  }
}
