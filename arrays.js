//arrays in js
let pnames = ["realme", "Iqoo", "vivo", "lg"]; //literal syntax
let prices = new Array(20000, 30000, 50000, 40000); //object syntax
// to get values
console.log(pnames[2]);
for (let names of pnames) {
  console.log(names);
}
// for-each method
let prdNames = pnames.forEach((val) => {
  console.log(val); //repeat names
}); //call back- vuka function lopala inko logic rasthe
//to add values in array
//push method,unshift,splice method
pnames.push("poco"); //for the last
console.log(pnames);
//unshift-for adding at the front
pnames.unshift("samsung");
console.log(pnames);
//splice-for adding in middle by using index values
pnames.splice(2, 0, "Moto", "oneplus");
console.log(pnames);
//to remove-pop(),shift(),splice()
pnames.pop();
console.log(pnames);
pnames.shift();
console.log(pnames);
pnames.splice(2, 1);
console.log(pnames);
//slice method to get portion values
console.log(pnames.slice(2, 4));
console.log(pnames.slice(-4, -2));
// to sort
prices.sort();
console.log(prices);
prices.reverse();
console.log(prices);
//to update
pnames[2] = "pooja";
console.log(pnames);
//to concate
let pnames1 = ["Ghanta", "poojasri"];
console.log(pnames.concat(pnames1));
//spread operator-new
let brands = [...pnames, ...pnames1];
console.log(brands);
//array adv methods
let sum = prices.reduce((tot, val) => {
  return tot + val;
}); //call back method
console.log(sum);
//map method
let offerPrice = prices.map((val) => {
  return val - 4000;
});
console.log(offerPrice);
