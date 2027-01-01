// let TicketDetails = {
//   name: "Alice",
//   age: 20,
//   price: 2000,
//   venue: "abcd hall",
// };

// // console.log(TicketDetails.name);

// // using for in loops

// for (let key in TicketDetails) {
//   console.log(TicketDetails[key]);
// }

// let student = {
//     name: "Rahul",
//     age: 21,
//     course: "JavaScript",
//     fees: 15000,
//     city: "Ahmedabad"
// };
// for (let key in student){
//     console.log(key,student [key])
// }

// let employee = {
//   name: "Yashvi",
//   age: 22,
//   salary: 25000,
//   department: "IT",
//   city: "Ahmedabad",
// };
// for (let key in employee) {
//   if (key === "age") {
//     console.log(key, employee[key]);
//   } else if (key === "city") {
//     console.log(key, employee[key]);
//   }
// }

// let student = {
//   name: "Rahul",
//   age: 21,
//   marks: 85,
//   attendance: 90,
//   fees: 15000
// };
// for(let key in student){
//     if(typeof student[key] === "number" && student[key] > 20){
//        console.log(key, student[key])
//     }
// }

// let products = {
//   product1: "Mobile",
//   price1: 15000,
//   product2: "Laptop",
//   price2: 45000,
//   product3: "Mouse",
//   price3: 500
// };
// for(let key in products){
//     if(typeof products[key] === "number" ){
//         console.log(key, products[key])
//     }
// }

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// for (let key in students) {
//   if (
//     typeof students[key] === "number" && students[key] >= 50 && key === "marks2")
//      {
//          console.log(students[key], students.student2);
//   } else if (
//     typeof students[key] === "number" &&
//     students[key] >= 50 &&
//     key === "marks4"
//   ) {
//     console.log(students[key], students.student4);
//   }
// }

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95
// };
// let count = 0
// for(let key in students){
//     if(typeof students[key] === "number" && students[key] >= 50 ){
//         count ++;
//     }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95
// };
// let highest = 0;
// for(let key in students){
//     if(typeof students[key] === "number" && students[key] > highest){
//         highest =  students[key]
//     }
// }
// console.log(highest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95
// };
// let lowest = 100;
// for(let key in students){
//     if(typeof students[key] === "number" && students[key] < lowest){
//         lowest =  students[key]
//     }
// }
// console.log(lowest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95
// };
// let total = 0;
// let count = 0;
// for(let key in students){
//     if(typeof students[key] === "number"){
//         total += students[key];
//         count ++;
//     }
// }
// console.log(total / count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let total = 0;
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number") {
//     total += students[key];
//     count++;
//   }
// }
// let average = total / count;
// console.log(average);
// count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] > average) {
//     count++;
//   }
// }
// console.log(count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let total = 0;
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number") {
//     total += students[key];
//     count++;
//   }
// }
// let average = total / count;
// console.log(average);
// count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] < average) {
//     count++;
//   }
// }
// console.log("Students Below Average:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] >= 50) {
//     count++;
//   }
// }
// console.log("passed students:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };

// let count = 0;

// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] < 50) {
//     count++;
//   }
// }
// console.log("failed students:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] >= 80) {
//     count++;
//   }
// }
// console.log("excellent students:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] % 2 === 0) {
//     count++;
//   }
// }
// console.log("Students with Even Marks:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] % 2 !== 0) {
//     count++;
//   }
// }
// console.log("Students with Even Marks:", count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let highest = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] % 2 === 0 && students[key] > highest ) {
//     highest = students[key];
//   }
// }
// console.log("Highest Even Marks:", highest);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] % 2 !== 0 && students[key] < lowest ) {
//     lowest = students[key];
//   }
// }
// console.log("lowest odd Marks:", lowest);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count;
// console.log(average)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count;
// // console.log(average)
// count = 0;
// for(let key in students){
// if (typeof students[key] === "number" && students[key] % 2 !== 0 && students[key] > average){
//   count++;
// }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count;
// // console.log(average)
// count = 0;
// for(let key in students){
// if (typeof students[key] === "number" && students[key] % 2 === 0 && students[key] < average){
//   count++;
// }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" ){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count;
// console.log(average)
// count = 0
// let highest = 0
// for(let key in students){
// if (typeof students[key] === "number" && students[key] > highest) {
//   highest = students[key];
// }
// }
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] > average && students[key] < highest){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number" ){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count;
// console.log(average)
// count = 0
// let lowest = 100
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] < lowest) {
//     lowest = students[key];
//   }
// }
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] < average && students[key] > lowest){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// sum = 0
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] > average){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// sum = 0
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] === average){
//    sum ++;
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// sum = 0
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] !== average){
//    sum ++;
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// sum = 0
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] < average){
//    sum += students[key]
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// count = 0
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] >= 40 && students[key] <= 90){
//    count ++
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for(let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count++
//   }
// }
// let average = sum / count
// console.log(average);
// count = 0
// for(let key in students){
//   if(typeof students[key] === "number" && (students[key] < 40 || students[key] > 90)){
//    count ++
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// let even = 0;
// let odd = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] %2 === 0){
//     even++;
//   }
// }
// console.log(even)
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] %2 !== 0){
//     odd++;
//   }
// }
// console.log(odd)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key]
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] >= 50){
//     count ++
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let highest = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > highest){
//     students[key] > highest
//     highest = students[key];
//   }
// }
// console.log(highest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < lowest){
//     students[key] < lowest;
//     lowest = students[key];
//   }
// }
// console.log(lowest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)
// count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > average){
//     students[key] > average;
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)
// let highest = 0;
// sum = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > average){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)
// count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < average){
//     count ++
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number"){
//     sum += students[key];
//     count ++;
//   }
// }
// let average = sum / count;
// console.log(average)
// sum = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < average){
//     sum += students[key]
//     count ++;
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] >= 80){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < 50){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let highest = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 === 0 && students[key] > highest){
//     highest = students[key]
//   }
// }
// console.log(highest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] % 2 !== 0 && students[key] < lowest){
//     lowest = students[key]
//   }
// }
// console.log(lowest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] >= 40 && students[key] <= 90){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] >= 40 && students[key] <= 90){
//     sum += students[key];
//   }
// }
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let count = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && (students[key] < 40 || students[key] > 90)){
//     count ++;
//   }
// }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let Highest = 0;
// let secondHighest = 0;

// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > Highest){
//     secondHighest = Highest;
//      Highest = students[key];
//   }else if(typeof students[key] === "number" && students[key] > secondHighest){
//     secondHighest = students[key];;
//   }
// }
// console.log(secondHighest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// let secondlowest = 100;

// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < lowest){
//     secondlowest = lowest;
//      lowest = students[key];
//   }else if(typeof students[key] === "number" && students[key] < secondlowest){
//     secondlowest = students[key];
//   }
// }
// console.log(secondlowest)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let highest = 0;
// let secondHighest = 0;
// let diffrence = 0;

// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > highest){
//     secondHighest = highest;
//      highest = students[key];
//   }else if(typeof students[key] === "number" && students[key] > secondHighest){
//     secondHighest = students[key];
//   }
// }
// for (let key in students){
//   if(typeof students[key] === "number"){
//    diffrence = highest - secondHighest;
//   }
// }
// console.log(diffrence)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// let secondlowest = 100;
// let highest = 0;
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] > highest){
//      highest = students[key];
//   }
// }
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < lowest){
//     secondlowest = lowest;
//      lowest = students[key];
//   }else if(typeof students[key] === "number" && students[key] < secondlowest){
//     secondlowest = students[key];;
//   }
// }
// let sum = highest + secondlowest;
// console.log(sum)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// let highest = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] > highest) {
//     highest = students[key];
//   }
// }
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] < lowest) {
//     lowest = students[key];
//   }
// }
// let diffrence = highest - lowest;
// console.log(diffrence);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let highest = 0;
// let secondHighest = 0;
// let count = 0;
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] > highest) {
//     secondHighest = highest;
//     highest = students[key];
//   }
// }
// for (let key in students) {
//   if (typeof students[key] === "number" && students[key] > secondHighest) {
//     count++;
//   }
// }
// console.log(count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let lowest = 100;
// let secondlowest = 100;
// let count = 0;

// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < lowest){
//     secondlowest = lowest;
//      lowest = students[key];
//   }
// }
// for (let key in students){
//   if(typeof students[key] === "number" && students[key] < secondlowest){
//     count ++;
//   }
//  }
// console.log(count)

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };

// let sum = 0;
// let count = 0;
// let average = 0;

// for(let key in students){
//   if(typeof students[key] === "number")
//     sum += students[key];
// }
// for(let key in students){
//   if(typeof students[key] === "number")
//     count ++;
// }
// average = sum / count

// let aboveAverageSum = 0

// for(let key in students){
//   if(typeof students[key] === "number" && students[key] > average)
//     aboveAverageSum += students[key];
// }
// console.log( aboveAverageSum);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };

// let sum = 0;
// let count = 0;
// let average = 0;

// for(let key in students){
//   if(typeof students[key] === "number")
//     sum += students[key];
// }
// for(let key in students){
//   if(typeof students[key] === "number")
//     count ++;
// }
// average = sum / count

// count = 0

// for(let key in students){
//   if(typeof students[key] === "number" && students[key] > average)
//     count ++;
// }
// console.log(count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };

// let sum = 0;
// let count = 0;
// let average = 0;

// for(let key in students){
//   if(typeof students[key] === "number")
//     sum += students[key];
// }
// for(let key in students){
//   if(typeof students[key] === "number")
//     count ++;
// }
// average = sum / count

// count = 0

// for(let key in students){
//   if(typeof students[key] === "number" && students[key] > average)
//     count ++;
// }
// console.log(count);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };
// let sum = 0;
// let count = 0;
// let average = 0;
// for(let key in students){
//   if(typeof students[key] === "number")
//     sum += students[key];
// }
// for(let key in students){
//   if(typeof students[key] === "number")
//     count ++;
// }
// average = sum / count;
// let belowAverageSum = 0;
// for(let key in students){
//   if(typeof students[key] === "number" && students[key] < average)
//     belowAverageSum += students[key]
// }
// console.log(belowAverageSum);

// let students = {
//   student1: "Rahul",
//   marks1: 45,
//   student2: "Priya",
//   marks2: 85,
//   student3: "Amit",
//   marks3: 30,
//   student4: "Neha",
//   marks4: 95,
// };

// let sum = 0;
// let count = 0;
// let average = 0;

// for(let key in students){
//   if(typeof students[key] === "number")
//     sum += students[key];
// }
// for(let key in students){
//   if(typeof students[key] === "number")
//     count ++;
// }
// average = sum / count;

// count = 0;

// for(let key in students){
//   if(typeof students[key] === "number" && students[key] >= average){
//     count ++;
//   }
// }

// console.log(count)

let students = {
  student1: "Rahul",
  marks1: 45,
  student2: "Priya",
  marks2: 85,
  student3: "Amit",
  marks3: 30,
  student4: "Neha",
  marks4: 95,
};
let sum = 0;
let count = 0;
let average = 0;
for(let key in students){
  if(typeof students[key] === "number")
    sum += students[key];
}
for(let key in students){
  if(typeof students[key] === "number")
    count ++;
}
average = sum / count;
count = 0;
let highest = 0;
for(let key in students){
  if(typeof students[key] === "number" && students[key] > highest){
    highest = students[key];
  }
}
console.log(highest)
count = 0;
for(let key in students){
  if(typeof students[key] === "number" && students[key] >= average && students[key] <= highest){
    count ++;
  }
}
console.log(count)