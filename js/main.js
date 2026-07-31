const display = document.querySelector("#display");
const copy = document.querySelector(".copy-btn");
const form = document.querySelector("form");


form.addEventListener("submit", (e) => {
  e.preventDefault();
  const dictionary =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{};:,.<>?/";
  let passlength = 8;
  let password = "";
  for (let i = 0; i < passlength; i++) {
    let randomIndex = Math.floor(Math.random() * dictionary.length);
    password += dictionary[randomIndex];
  }

  display.value = password;

  copy.addEventListener("click", () => {
    display.select(); // highlight the text
    display.setSelectionRange(0, display.value.length); // cover start to end 
    navigator.clipboard.writeText(display.value).then(() => {
      Swal.fire({
        text: "Your password copied.",
        icon: "success",
      });
      form.reset();
    });
  });
});
