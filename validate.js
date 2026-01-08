//js validations
function validate() {
  //request data gathering logic
  let uname = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let cnfpassword = document.getElementById("cnfpassword").value;
  let phno = document.getElementById("phone").value;
  let regexp = /[a-z][A-Z]/;
  let regexp1 = /[0-9] {10}/;
  //form validation logic
  if (uname == "") {
    alert("plz enter username ");
    return false;
  }
  if (pass == "") {
    alert("plz enter password ");
    return false;
  }
  if (pass.length < 8 || pass.length > 12) {
    alert("Password should be 8 characters and maximum 12 characters");
    return false;
  }
  if (!regexp.test(pass)) {
    alert("password combination of small,caps letter");
    return false;
  }
  if (cnfpassword == "") {
    alert("plz enter the confrim password");
    return false;
  }
  if (cnfpassword != pass) {
    alert("Password mismatched");
    return false;
  }
  if (phno == "") {
    alert("plz enter phone number ");
    return false;
  }
  if (!regexp1.test(phno)) {
    alert("enter valid phno");
    return false;
  }
  return true;
}
