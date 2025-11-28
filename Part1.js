/*============= Assignment 1 - Part 1: Coding Questions =============*/

/*============= Question 1 =============*/

// function convertToNumber(input) {
//   if (isNaN(+input)) {
//     return "Invalid input! Please enter a number.";
//   }
//   let num = +input + 7;
//   return num;
// }

// let result = convertToNumber("25");
// console.log("Question 1 Result: ", result);

/*============= Question 2 =============*/

// function checkFalsyValue(input) {
//   if (!input) {
//     return "The value is Invalid.";
//   } else {
//     return "The value is Valid.";
//   }
// }
// let result = checkFalsyValue(0);
// console.log("Question 2 Result: ", result);

/*============= Question 3 =============*/

// function printOddNumbers() {
//   let oddNumbers = [];
//   for (let i = 1; i <= 10; i++) {
//     if (i % 2 != 0) {
//       oddNumbers.push(i);
//     }
//   }
//   return oddNumbers;
// }
// console.log("Question 3 Result: ", printOddNumbers());

/*============= Question 4 =============*/

// function filterEvenNumbers(num) {
//   return num % 2 == 0;
// }
// let arr = [1, 2, 3, 4, 5];
// let result = arr.filter(filterEvenNumbers);
// console.log("Question 4 Result: ", result);

/*============= Question 5 =============*/

// function mergeTwoArrays(arr1, arr2) {
//   let mergedResult = [...arr1, ...arr2];
//   return mergedResult;
// }
// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];
// let mergedArray = mergeTwoArrays(array1, array2);
// console.log("Question 5 Result: ", mergedArray);

/*============= Question 6 =============*/

// function dayOfWeek(num) {
//   switch (num) {
//     case 1:
//       return "Sunday";
//     case 2:
//       return "Monday";
//     case 3:
//       return "Tuesday";
//     case 4:
//       return "Wednesday";
//     case 5:
//       return "Thursday";
//     case 6:
//       return "Friday";
//     case 7:
//       return "Saturday";
//     default:
//       return "Invalid input!";
//   }
// }
// let result = dayOfWeek(3);
// console.log("Question 6 Result: ", result);

/*============= Question 7 =============*/

// function lengthOfString(str) {
//   return str.length;
// }
// let inputString = ["a", "ab", "abc"];
// let result = inputString.map(lengthOfString);
// console.log("Question 7 Result: ", result);

/*============= Question 8 =============*/

// function divisibleByThreeAndFive(num) {
//   if (num % 3 == 0 || num % 5 == 0) {
//     if (num % 3 == 0) {
//       if (num % 5 == 0) {
//         return "Divisible by both 3 and 5";
//       } else {
//         return "Only Divisible by 3";
//       }
//     } else {
//       return "Only Divisible by 5";
//     }
//   }
//   return "Not divisible by 3 or 5";
// }
// let result = divisibleByThreeAndFive(2);
// console.log("Question 8 Result: ", result);

/*============= Question 9 =============*/

// let squareNumber = (num) => num * num;

// let result = squareNumber(5);
// console.log("Question 9 Result: ", result);

/*============= Question 10 =============*/

// function destObject(obj) {
//   let { name, age, city } = obj;
//   return `${name} is ${age} years old`;
// }
// let person = { name: "John", age: 25 };
// let result = destObject(person);
// console.log("Question 10 Result: ", result);

/*============= Question 11 =============*/

// function sum(...arr) {
//   let total = 0;
//   for (let i = 0; i < arr.length; i++) {
//     total += arr[i];
//   }
//   return total;
// }
// let result = sum(1, 2, 3, 4, 5);
// console.log("Question 11 Result: ", result);

/*============= Question 12 =============*/

// function retPromise() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }
// retPromise().then((message) => {
//   console.log("Question 12 Result: ", message);
// });

/*============= Question 13 =============*/

// function largestNumber(arr) {
//   let max = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// }
// let numbers = [1, 3, 7, 2, 4];
// let result = largestNumber(numbers);
// console.log("Question 13 Result: ", result);

/*============= Question 14 =============*/

// function arrOfKeys(obj) {
//   return Object.keys(obj);
// }
// let person = { name: "Alice", age: 25, city: "New York" };
// let result = arrOfKeys(person);
// console.log("Question 14 Result: ", result);

/*============= Question 15 =============*/

// function splitString(str) {
//   return str.split(" ");
// }
// let result = splitString("The quick brown fox");
// console.log("Question 15 Result: ", result);

/*=======================================*/
