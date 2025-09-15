const userLoginInput = document.querySelector("#user-login");
const passwordStrongLoginInput = document.querySelector(
  "#password-strong-login"
);
const loginButton = document.querySelector(".login_button_inside_page");
const randomNumber = Math.floor(Math.random() * 99999) + 1;

loginButton.addEventListener("click", function () {
  const username = userLoginInput.value.trim();

  if (/^[a-zA-Z]+$/.test(username)) {
    alert("Valid input: only alphabets allowed");
    console.log("Valid input: only alphabets allowed");
  } else {
    alert("Invalid: numbers or special characters not allowed");
    console.log("Invalid: numbers or special characters not allowed");
  }
});
