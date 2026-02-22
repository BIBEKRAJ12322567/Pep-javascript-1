 //let score= 90;
// if(score >50){
//     console.log("Pass")
// }
// else{
//     console.log("Fail")


// let score= 90
// return result

// if(score >50){
//     return  "Pass"
// }
// else{
//     return "Fail"
// }
// console.log(result)

// let score = 90;
// let result = score > 50 ? "Pass" : "Fail"
// console.log(result)


// let score = 9;
// let result = score > 50 && "Pass" 
// console.log(result)

// let score;
// let result = score || 30;
// console.log(result)

let marks = 22;
let grade;

switch (true) {
  case (marks >= 90):
    grade = "O";
    break;
  case (marks >= 80):
    grade = "A+";
    break;
  case (marks >= 70):
    grade = "A";
    break;
  case (marks >= 60):
    grade = "B+";
    break;
  case (marks >= 50):
    grade = "B";
    break;
  case (marks >= 40):
    grade = "C";
    break;
  default:
    grade = "Failed";
}

console.log("Grade:", grade);
