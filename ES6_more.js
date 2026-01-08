//multi line string
//we use bactic(`)
let info = `Welcome to IT
Welcome to vignan
Welcome to Mern stack`;
console.log(info);
//string interpolation
let first_name = "Vasavi";
let last_name = "potla";
console.log(`${first_name} ${last_name}`);
//array destructing
let pname = ["realme", "Vivo", "readme"];
let [brand1, brand2, brand3] = pname;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const movinfo = {
  movname: "Bahubali",
  movhero: "Darling",
  director: "Rajamouli",
};
let { movname, movhero, director } = movinfo;
console.log(movname);
console.log(movhero);
console.log(director);
