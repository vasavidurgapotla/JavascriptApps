//event logic
function buttonresult() {
  alert("Hiii");
}
let btnvalue = document.getElementById("demo1");
btnvalue.addEventListener("click", buttonresult);
const buttonres = () => {
  alert("hello");
};
let btnvalue1 = document.getElementById("demo");
btnvalue1.addEventListener("click", buttonres);
let infoval = document.getElementById("info");
const mouseinhover = () => {
  infoval.style.color = "blue";
};
const mouseouthover = () => {
  infoval.style.color = "";
};
info.addEventListener("mousehover", mouseinhover);
info.addEventListener("mouseout", mouseouthover);
//oninput logic
let input_val = document.getElementById("demo2");
let p_val = document.getElementById("sample");
const oninputres = () => {
  let input_info = input_val.value;
  p_val.textContent = input_info;
};
input_val.addEventListener("hover", oninputres);
