let buttons = document.querySelectorAll(".button");
let body = document.querySelector("body");

buttons.forEach((button) => {
  button.addEventListener("click", (painter) => {
    switch (painter.target.id) {
      case "green":
        body.style.backgroundColor = "cornflowerblue";
        break;

      case "yellow":
        body.style.backgroundColor = "yellow";
        break;

      case "aqua":
        body.style.backgroundColor = "aqua";
        break;

      case "white":
        body.style.backgroundColor = "white";
        break;

      case "violet":
        body.style.backgroundColor = "violet";
        break;

      default:
        console.log("Color nahi mila");
    }
  });
});