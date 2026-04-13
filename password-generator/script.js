// DOM Elements - all the elements we need from HTML
const passwordInput = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateButton = document.getElementById("generate-btn");
const copyButton = document.getElementById("copy-btn");
const strengthBar = document.querySelector(".strength-bar");
const strengthText = document.querySelector(".strength-container p");
const strengthLabel = document.getElementById("strength-label");

// Character sets
const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numberCharacters = "0123456789";
const symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";

lengthSlider.addEventListener('input', () => {
  lengthDisplay.textContent = lengthSlider.value;
})

generateButton.addEventListener('click', generatePassword);

function generatePassword() {
  const length = Number(lengthSlider.value);
  const includeUppercase = uppercaseCheckbox.checked;
  const includeLowercase = lowercaseCheckbox.checked;
  const includeNumbers = numbersCheckbox.checked;
  const includeSymbols = symbolsCheckbox.checked;

  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols){
    alert('Please, check a least one char type');
    return
  }

  let allCharacters = "";
  let strength = 0;

  if (includeUppercase) allCharacters += uppercaseLetters;
  if (includeLowercase) allCharacters += lowercaseLetters;
  if (includeNumbers) allCharacters += numberCharacters;
  if (includeSymbols) allCharacters += symbolCharacters;

  if (includeUppercase)  strength += 15;
  if (includeLowercase) strength += 15;
  if (includeNumbers) strength += 15;
  if (includeSymbols) strength += 15;

  if (length > 23) strength += 40;

  strengthBar.style.width = strength + "%";

  if (strength > 45){
    
  }

  let newPassword = "";

  for(let i = 0 ; i < length; i++){
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    newPassword += allCharacters[randomIndex];
  }

  passwordInput.value = newPassword;
  console.log(newPassword)

}

document.addEventListener('DOMContentLoaded', generatePassword);

copyButton.addEventListener('click', copyPassword);

function copyPassword() {
  copyButton.classList.remove("far", "fa-copy");
  copyButton.classList.add("fa-solid", "fa-check");

  setTimeout(()=> {
    copyButton.classList.remove("fa-solid", "fa-check");
    copyButton.classList.add("far", "fa-copy");
  },1000);

  navigator.clipboard.writeText(passwordInput.value);
  
}