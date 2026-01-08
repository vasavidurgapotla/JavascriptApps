//loops in js
//for loop
for (let i = 1; i <= 10; i++) {
  console.log("i value is:", +i);
}
// while
let j = 1;
while (j <= 10) {
  console.log("j value is:", +j);
  j++;
}
// Do while
let n = 1;
do {
  console.log("n value is:", +n);
  n++;
} while (n <= 10);
//New loops in advance  js(ES6) //for-of,for-in // These loops are used to work with iterables(String,Array,object)
let pnames = ["Realme", "Samsung", "Redme", "Vivo"];
for (let names of pnames) {
  console.log(names);
}
let empinfo = {
  eid: 1001,
  ename: "Vasavi",
  esalary: 50000,
};
for (let info in empinfo) {
  console.log(empinfo[info]);
}
// if we need to access array we use for-of
//if we need to access object we use for-in