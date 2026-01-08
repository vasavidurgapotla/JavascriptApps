//callback function with synchronous
console.log("Hi");
let prices = [20000, 30000, 45000, 50000, 25000];
let newprices = prices.filter((val) => {
  //callback function
  return val > 20000;
});
console.log(newprices);
console.log("hello");
