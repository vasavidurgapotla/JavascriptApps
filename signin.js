document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");

  form.addEventListener("submit", function (event) {
    // Prevent the default form submission (page refresh)
    event.preventDefault();

    // Get values from the inputs
    const username = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    // Simple validation logic
    if (username.trim() === "") {
      alert("Please enter a username.");
      return;
    }

    if (pass === "") {
      alert("Please enter a password.");
      return;
    }

    if (pass !== confirmPass) {
      alert("Passwords do not match! Please try again.");
      return;
    }

    // If everything is correct
    console.log("Form Submitted for:", username);
    alert("Registration Successful for " + username + "!");

    // Optionally reset the form after success
    // form.reset();
  });
});
