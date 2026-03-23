"use strict";

const inputDate = document.querySelector(".input-date");
const btnCalc = document.querySelector(".btn-calc");
const ageText = document.querySelector(".age-text");

let birthday, message;

inputDate.addEventListener("input", function (e) {
  birthday = e.target.value;
});

btnCalc.addEventListener("click", function () {
  displayMessage(`You're ${getAge(birthday)} years old!`);
});

function displayMessage(message) {
  ageText.textContent = message;
}

function getAge(date) {
  let today = new Date();
  birthday = new Date(date);
  let age = today.getFullYear() - birthday.getFullYear();
  let m = today.getMonth() - birthday.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
    age--;
  }
  return age;
}
