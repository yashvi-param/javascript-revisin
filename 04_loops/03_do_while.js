// let num = 1;

// let sum = 0;

// do {

//   sum += num;
//     num++;
// } while (num <= 100);

// console.log("the sum of 100 number is ", sum);

// let num = 1;

// do{

//   console.log("this is complete", num)
//   num ++;

// }while(num <= 50)

// let num = 1;

// do {
//   if (num % 2 === 0) {
//     console.log("this print all even numbers", num);
//   }
//   num++;
// } while (num <= 100);

// let num = 1;

// do {
//   if (num % 2 !== 0) {
//     console.log("this print all even numbers", num);
//   }
//   num++;
// } while (num <= 100);

// let num = 100;

// do {
//   console.log(num);
//   num--;
// } while (num >= 1);

// let num = 1;

// let sum = 0;

// do {
//   if (num % 2 === 0) {
//     sum = sum + num;
//   }
//   num++;
// } while (num <= 100);

// console.log(sum);

// let num = 1;

// let sum = 0;

// do {
//   if (num % 2 !== 0) {
//     sum = sum + num;
//   }
//   num++;
// } while (num <= 100);

// console.log(sum);

// let num = 1;

// let multiple = 0;

// do {
//   multiple = num * 7;
//   console.log(multiple);
//   num ++;
// } while (num <= 10);

// let num = 1;

// let factorial = 1;

// do{
//   factorial = num * factorial;
//   num ++;
// }while(num <= 5)

//   console.log(factorial)

// let num = 1;

// let count = 0;

// do{
//   if(num % 7 === 0){
//     count ++;
//   }
//   num ++;
// }while(num <= 100)

//    console.log(count)

// let num = 12345;

// let sum = 0;

// do{
//   // sum = num + sum;
//   let digit = num % 10;
//   num = Math.floor(num / 10);
//   sum = digit + sum;
// }while(num > 0);

// console.log(sum)

// let num = 123456789;

// let count = 0;

// do {
//   let digit = num % 10;
//   num = Math.floor(num / 10);
//   count ++;
// }while(num > 0)

//   console.log(count);

// let num = 1234;

// let product = 1;

// do {
//   digit = num % 10;
//   num = Math.floor(num / 10);
//   product = product * digit;
// } while (num > 0);

// console.log(product);

// let num = 12345;

// let reverse = 0;

// do {
//   digit = num % 10;
//   num = Math.floor(num / 10);
//   reverse = reverse * 10 + digit
// }while(num > 0)

//   console.log(reverse)

// let num = 121;
// let original = num;
// let reverse = 0;

// do {
//   digit = num % 10;
//   num = Math.floor(num / 10);
//   reverse = reverse * 10 + digit;
// } while (num > 0);

//  if(original === reverse){
//     console.log("Palindrome Number")
//   }else{
//     console.log("Not Palindrome")
//   }

// let num = 123456;

// let count = 0;

// do {
//   let digit = num % 10;
//   num = Math.floor(num / 10);
//   if (digit % 2 === 0) {
//     count++;
//   }
// } while (num > 0);

// console.log(count);

let num = 123456789;

let count = 0;

do {
  let digit = num % 10;
  num = Math.floor(num / 10);
  if (digit % 2 !== 0) {
    count++;
  }
} while (num > 0);

console.log(count);

