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

// let num = 123456789;

// let count = 0;

// do {
//   let digit = num % 10;
//   num = Math.floor(num / 10);
//   if (digit % 2 !== 0) {
//     count++;
//   }
// } while (num > 0);

// console.log(count);

// let num = 123456;

// let sum = 0;

// do{
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit % 2 === 0){
//         sum = digit + sum;
//     }
// }while(num > 0)

// console.log("sum of even number", sum)

// let num = 123456789;

// let sum = 0;

// do{
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit % 2 !== 0){
//         sum = digit + sum;
//     }
// }while(num > 0)

// console.log("sum of odd number", sum)

// let num = 123456789;

// let count = 0;

// do{
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit > 5){
//         count ++;
//     }
// }while(num > 0)

// console.log("count of greater than 5", count)

// let num = 58329;

// let largest = 0
// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if( digit > largest){
//         largest = digit;
//     }

// }while (num > 0)

// console.log(largest)

// let num = 58329;

// let smallest = 9
// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if( digit < smallest){
//        smallest = digit;
//     }

// }while (num > 0)

// console.log(smallest)

// let num = 58329;
// let smallercount = 0;
// let greatercount = 0;
// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if( digit <= 5){
//        smallercount ++;
//     }
//     else{
//        greatercount ++;
//     }

// }while (num > 0)

// console.log(smallercount, greatercount)

// let num = 58329;

// let largestdigit = 0;
// let secondlargestdigit = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10);

//     if (digit > largestdigit) {
//         secondlargestdigit = largestdigit;
//         largestdigit = digit;
//     }
//     else if (digit > secondlargestdigit) {
//         secondlargestdigit = digit;
//     }

// } while (num > 0);

// console.log("Largest digit:", largestdigit);
// console.log("Second largest digit:", secondlargestdigit);

// let num = 58329;

// let smallestdigit = 9;
// let secondsmallestdigit = 8;

// do {
//   let digit = num % 10;
//   num = Math.floor(num / 10);

//   if (digit < smallestdigit) {
//     secondsmallestdigit = smallestdigit;
//     smallestdigit = digit;
//   } else if (digit < secondsmallestdigit) {
//     secondsmallestdigit = digit;
//   }
// } while (num > 0);

// console.log("smallest digit:", smallestdigit);
// console.log("Second smallest digit:", secondsmallestdigit);

// let num = 58329;

// let prime = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit === 3 || digit === 2 || digit === 5 || digit ===7){
//         prime ++;
//     }
// } while (num > 0);

// console.log(prime);




// let num = 58329;

// let notprime = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit === 8 || digit === 9){
//         notprime ++;
//     }
// } while (num > 0);

// console.log(notprime);


// let num = 58329;

// let sum = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit === 5 || digit === 2 || digit === 3 || digit === 7){
//         sum = sum + digit
//     }
    
// } while (num > 0);

// console.log(sum);




// let num = 58329;

// let sum = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10)
//     if(digit === 8 || digit === 9){
//         sum = sum + digit;
//     }
    
// } while (num > 0);

// console.log(sum);



// let num = 58329;
// let sum = 0;
// let count = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10);

//     sum = sum + digit;
//     count++;

// } while (num > 0);

// let average = sum / count;

// num = 58329;

// let greatercount = 0;

// do {
//     let digit = num % 10;
//     num = Math.floor(num / 10);

//     if (digit > average) {
//         greatercount++;
//     }

// } while (num > 0);

// console.log("Average:", average);
// console.log("Count:", greatercount);




// let num = 74628;

// let sum = 0;

// do{
//    let digit = num % 10;
//    num = Math.floor(num / 10);
//    if(digit % 2 === 0){
//     sum = sum + digit
//    }
// }while(num > 0)

// console.log("sum of even number", sum)




// let num = 74628;

// let oddcount = 0;

// do{
//    let digit = num % 10;
//    num = Math.floor(num / 10);
//    if(digit % 2 !== 0){
//     oddcount ++;
//    }
// }while(num > 0)

// console.log("sum of odd number", oddcount)



// let num = 74628;

// let largestdigit = 0;

// do{
//    let digit = num % 10;
//    num = Math.floor(num / 10);
//    if(digit > largestdigit){
//     largestdigit = digit;
//    }
// }while(num > 0)

// console.log("sum of Largest digit", largestdigit)