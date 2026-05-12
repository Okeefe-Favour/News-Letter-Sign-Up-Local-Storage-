"use strict";
const firstDiv = document.querySelector(".first-box");
console.log(firstDiv);
const emailInput = document.getElementById("emailInput");
console.log(emailInput);
const errorSpan = document.getElementById("error");
console.log(errorSpan);
const btn = document.getElementById("sub");
console.log(btn);
const form = document.getElementById("form");
console.log(form);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(e);
  const signIn = emailInput.value;

  if (signIn === "") {
    errorSpan.textContent = "fill the field";
    return;
  } else if (!signIn.includes("@gmail.com")) {
    errorSpan.textContent = "valid email required";
    return;
  } else {
    errorSpan.textContent = "";
    localStorage.setItem("userEmail", signIn);
    window.location.href = "thank.html";
    return;
  }
  
});
function handleInput() {
  if (emailInput.value.trim().length > 0) {
    errorSpan.textContent = "";
  }
}
emailInput.addEventListener("input", handleInput);
