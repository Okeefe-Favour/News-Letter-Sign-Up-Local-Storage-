"use strict";
const thankBtn = document.getElementById("sup");
console.log(thankBtn);
const emailSpan = document.getElementById("emailSpan");
console.log(emailSpan);
const savedEmail = localStorage.getItem("userEmail");
console.log(savedEmail);
if (savedEmail) {
  emailSpan.textContent = savedEmail;
}
function reset() {
  // emailSpan.textContent = "";
  localStorage.removeItem("userEmail");
  window.location.href = "index.html";
}
thankBtn.addEventListener("click", reset);
