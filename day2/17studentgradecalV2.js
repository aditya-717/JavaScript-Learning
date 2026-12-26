let name = 'cristanio ronaldo';
let english = 55;
let maths = 81;
let science = 82;
let computer = 55;
let physics = 100;
let marks = english+science+computer+maths+physics;
console.log(`name: ${name}`)


const validateMarks = (n)=> n>=0 && n<=100;



const calculatePercentage =(marks)=>{
   const percentage = (marks)/500*100;
    return percentage;
}
let percentage =calculatePercentage(marks);


const checkPass = (english,science,computer,maths,physics)=> {
  if(english>=35 && science>=35 && computer >=35 && maths>=35 && physics >=35){ 
    return `PASS`;
  }
  else{
    return `Fail`;
  }
}


const calculateGrade = (n)=>{
    if(n>=90) return `A+`;
    else if(n>=80) return `A`;
     else if(n>=70) return `B`;
      else if(n>=60) return `C`;
       else if(n>=50) return `D`;
        else if(n>=35) return `E`;
         else return "F";
}


const result = checkPass(english, science, computer, maths, physics);
let grade;
if(result==='PASS') {
  grade=calculateGrade(percentage);}
else{
  grade ='F';
}


if(validateMarks(maths)&& validateMarks(english)&& validateMarks(science)&& validateMarks(physics)&& validateMarks(computer)){  
console.log(`Total marks: ${marks}/500`);
console.log(`Percentage: ${percentage}%`);
console.log(`result: ${result}`);
console.log(`Grade: ${grade}`);
}
else{
  console.log("invalid marks");
}