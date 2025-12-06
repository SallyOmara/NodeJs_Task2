/*============= Assignment 1 - Part3: Bonus =============*/

/*============= Bonus Question =============*/

var findKthPositive = function (arr, k) {
  let count = 0,
    f = 0,
    d = 0;
  for (let i = 1; count < k; i++) {
    if (i == arr[d]) {
      d++;
    } else {
      count++;
      f = i;
    }
  }
  return f;
};

let arr = [2, 3, 4, 7, 11];
let k = 5;
let result = findKthPositive(arr, k);
console.log(
  `Bonus Question Result: The ${k}th missing positive integer is ${result}`
);

/*=======================================*/
