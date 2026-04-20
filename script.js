function Convert() {
  //get user inputs
  let value = document.getElementById("userInput").value;
  let firstSelect = document.getElementById("firstSelect").value;
  let secondSelect = document.getElementById("secondSelect").value;
  let display = document.getElementById("display");

  if (value) {
    if (firstSelect == "firstG" && secondSelect == "secondKg") {
      display.value = `${value / 1000} Kg`;
    } else if (firstSelect == "firstKg" && secondSelect == "secondG") {
      display.value = `${value * 1000} g`;
    } else {
      alert("Please Select Difference Options");
    }
  } else {
    alert("Invalid Input!");
  }
}
