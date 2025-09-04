function welcome1() {
  alert("Welcome to the world of aespa!");
}

function welcome2() {
  alert("You are enough. You are a rich man.");
}

function welcome3() {
  alert("Explore the metaverse with aespa!");
}

function welcome4() {
  alert("Thanks for visiting this fan page!");
}

function getMyName() {
  const name = prompt("What's your name?");
  document.getElementById("output").innerHTML = `Hello, ${name}! Welcome to the aespa universe.`;
}

function getProfileInfo() {
  const name = prompt("Enter your name:");
  const age = prompt("Enter your age:");
  const color = prompt("Enter your favorite color:");
  document.getElementById("output").innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Favorite Color:</strong> ${color}</p>
  `;
}

function miniCalculator() {
  const num1 = parseFloat(prompt("Enter first number:"));
  const num2 = parseFloat(prompt("Enter second number:"));
  const sum = num1 + num2;
  document.getElementById("output").innerHTML = `Sum: ${sum}`;
}

function generateRandomNumber() {
  const random = Math.floor(Math.random() * 100) + 1;
  document.getElementById("output").innerHTML = `Random Number: ${random}`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("Welcome1").addEventListener("click", welcome1);
  document.getElementById("Welcome2").addEventListener("click", welcome2);
  document.getElementById("Welcome3").addEventListener("click", welcome3);
  document.getElementById("Welcome4").addEventListener("click", welcome4);
  document.getElementById("GetName").addEventListener("click", getMyName);
  document.getElementById("Profile").addEventListener("click", getProfileInfo);
  document.getElementById("miniCalculator").addEventListener("click", miniCalculator);
  document.getElementById("RandomNum").addEventListener("click", generateRandomNumber);
});
