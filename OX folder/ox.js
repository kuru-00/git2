let R1C1 = document.getElementById("R1C1");
let R1C2 = document.getElementById("R1C2");
let R1C3 = document.getElementById("R1C3");

let R2C1 = document.getElementById("R2C1");
let R2C2 = document.getElementById("R2C2");
let R2C3 = document.getElementById("R2C3");

let R3C1 = document.getElementById("R3C1");
let R3C2 = document.getElementById("R3C2");
let R3C3 = document.getElementById("R3C3");

let X = "X";
let O = "O";

variable = true;

//  this is the area of the players results
R1C1.addEventListener("click", (e) => {
  // console.log("e", e.target);
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R1C1.textContent = X;
  } else {
    R1C1.textContent = O;
  }
  variable = !variable;
  score();
});
R1C2.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;

  if (variable) {
    R1C2.textContent = X;
  } else {
    R1C2.textContent = O;
  }
  variable = !variable;
  console.log(R1C2.innerText);
  score();
});
R1C3.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;

  if (variable) {
    R1C3.textContent = X;
  } else {
    R1C3.textContent = O;
  }
  variable = !variable;
  score();
  console.log(variable);
});

R2C1.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R2C1.textContent = X;
  } else {
    R2C1.textContent = O;
  }
  variable = !variable;
  score();
});
R2C2.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R2C2.textContent = X;
  } else {
    R2C2.textContent = O;
  }
  variable = !variable;
  score();
});
R2C3.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R2C3.textContent = X;
  } else {
    R2C3.textContent = O;
  }
  variable = !variable;
  score();
});

R3C1.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R3C1.textContent = X;
  } else {
    R3C1.textContent = O;
  }
  variable = !variable;
  score();
});
R3C2.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R3C2.textContent = X;
  } else {
    R3C2.textContent = O;
  }
  variable = !variable;
  score();
});
R3C3.addEventListener("click", (e) => {
  if (e.target.innerText.length !== 0) return;
  if (variable) {
    R3C3.textContent = X;
  } else {
    R3C3.textContent = O;
  }
  variable = !variable;
  score();
});

// this is area of the score

function score() {
  if (
    R1C1.innerText === "X" &&
    R1C2.innerText === "X" &&
    R1C3.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C1.innerText === "O" &&
    R1C2.innerText === "O" &&
    R1C3.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  if (
    R2C1.innerText === "X" &&
    R2C2.innerText === "X" &&
    R2C3.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R2C1.innerText === "O" &&
    R2C2.innerText === "O" &&
    R2C3.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }
  if (
    R3C1.innerText === "X" &&
    R3C2.innerText === "X" &&
    R3C3.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R3C1.innerText === "O" &&
    R2C2.innerText === "O" &&
    R3C3.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  //  VERTICAL WIN
  if (
    R1C1.innerText === "X" &&
    R2C1.innerText === "X" &&
    R3C1.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C1.innerText === "O" &&
    R2C1.innerText === "O" &&
    R3C1.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  if (
    R1C2.innerText === "X" &&
    R2C2.innerText === "X" &&
    R3C2.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C2.innerText === "O" &&
    R2C2.innerText === "O" &&
    R3C2.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  if (
    R1C3.innerText === "X" &&
    R2C3.innerText === "X" &&
    R3C3.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C3.innerText === "O" &&
    R2C3.innerText === "O" &&
    R3C3.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  // DIAGONAL SCORE

  if (
    R1C1.innerText === "X" &&
    R2C2.innerText === "X" &&
    R3C3.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C1.innerText === "O" &&
    R2C2.innerText === "O" &&
    R3C3.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }

  if (
    R1C3.innerText === "X" &&
    R2C2.innerText === "X" &&
    R3C1.innerText === "X"
  ) {
    console.log("X IS THE WINNER");
  } else if (
    R1C3.innerText === "O" &&
    R2C2.innerText === "O" &&
    R3C1.innerText === "O"
  ) {
    console.log("O IS THE WINNER");
  }
}
