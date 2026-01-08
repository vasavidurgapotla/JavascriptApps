const movinfo = {
  moviename: "Akanda 2",
  Hero: "Balakrishna",
  director: "Boyapati",
}; // how to get properties
console.log(movinfo.Hero);
console.log(movinfo["director"]);
//for-in
for (let info in movinfo) {
  console.log(movinfo[info]);
}
//advance object
//object.Keys
//to get only keys
Object.keys(movinfo).forEach((key) => {
  console.log(key);
});
//to get only values
//object.values
Object.values(movinfo).forEach((value) => {
  console.log(value);
});
//to get both keys and values
//object.entries
Object.entries(movinfo).forEach((entry) => {
  console.log(entry[0] + " :" + entry[1]);
});
//for-of
for (let [inf, infvalue] of Object.entries(movinfo)) {
  console.log(inf + ":" + infvalue);
}
//I need to explore more methods in objects
//nestedd objects
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const order = {
  products: [
    { pid: 1001, pname: "Drone", prize: 2000 },
    { pid: 1002, pname: "AC", prize: 30000 },
  ],
  address: {
    Area: "vadlamudi",
    pincode: 522213,
    state: "Andhrapradesh",
  },
  uinfo: {
    uname: "Vasavi",
    uphno: 9876543210,
  },
};
console.log(order.uinfo.uname);
