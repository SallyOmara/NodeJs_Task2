/*============= Assignment 1 - Part3: Bonus =============*/

/*============= Bonus Question =============*/

var createCounter = function (init) {
  let count = init;
  return {
    increment: function () {
      count += 1;
      console.log(count);
    },
    decrement: function () {
      count -= 1;
      console.log(count);
    },
    reset: function () {
      count = init;
      console.log(count);
    },
  };
};

const counter = createCounter(5);
counter[`increment`](); // 6
counter.reset(); // 5
counter.decrement(); // 4

/*=======================================*/
