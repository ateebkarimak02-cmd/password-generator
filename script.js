const input = document.getElementById("input");
const slider = document.getElementById("slider");
const slidervalue = document.getElementById("slidervalue");
const uppercaseletterscheckbox = document.getElementById(
  "uppercase-letters-checkbox",
);
const lowercaseletterscheckbox = document.getElementById(
  "lowercase-letters-checkbox",
);
const numberscheckbox = document.getElementById("numbers-checkbox");
const specialcharactercheckbox = document.getElementById(
  "special-character-checkbox",
);
const generatepassword = document.getElementById("generate-password");
const icon = document.getElementById("icon");

slidervalue.textContent = slider.value;
slider.addEventListener("input", () => {
  slidervalue.textContent = slider.value;
});

generatepassword.addEventListener("click", () => {
  input.value = PasswordGeneration();
});

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const specialchars = "~!@#$%^&*";

function PasswordGeneration() {
  let allcharacters = "";
  let passgen = "";
  if (uppercaseletterscheckbox.checked) {
    allcharacters += uppercase;
  }
  if (lowercaseletterscheckbox.checked) {
    allcharacters += lowercase;
  }
  if (numberscheckbox.checked) {
    allcharacters += numbers;
  }
  if (specialcharactercheckbox.checked) {
    allcharacters += specialchars;
  }
  if (allcharacters.length === 0) {
    alert(
      "first please check either one or many checkboxes for your password generation",
    );
  }
  if (allcharacters === "" || allcharacters.length === 0) {
    return passgen;
  }
  for (let i = 1; i <= slider.value; i++) {
    passgen += allcharacters.charAt(
      Math.floor(Math.random() * allcharacters.length),
    );
  }
  return passgen;
}

icon.addEventListener("click", () => {
  if (input.value === "") {
    alert("please generate password first!");
  } else {
    navigator.clipboard.writeText(input.value);
  }
  icon.innerText = "check";
  icon.style.transition = "0.3s";
  icon.title = "password copied..";
  setTimeout(() => {
    icon.innerHTML = "content_copy";
    icon.title = "";
  }, 2000);
});
