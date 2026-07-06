const SeatAvailable = document.getElementById("seatAvailable");
const ageAbove50 = document.getElementById("ageAbove50");
const hadAdhar = document.getElementById("hadAdhar");
const checkButton = document.getElementById("checkStatus");
const passengerStatus = document.getElementById("status");

checkButton.addEventListener("click", function () {
  let isSeatAvailable = SeatAvailable.checked;
  let isageAbove50 = ageAbove50.checked;
  let ishadAdhar = hadAdhar.checked;

  console.log(isSeatAvailable, isageAbove50, ishadAdhar);

  let feedback;
  if (isSeatAvailable) {
    console.log("Seat available.");
    feedback = "Seat available, ";
    if (isageAbove50) {
      console.log("Age above 50.");
      feedback += "Age above 50, ";
      if (ishadAdhar) {
        console.log("He carried AdharCard.");
        feedback += "He carried Adharcard.";
        let confirmMsg = confirm(
          "Are You Sure!, Do You Want To Come Inside Bus?"
        );
        console.log("Confirm Message: " + confirmMsg);
        if (confirmMsg) {
          alert("Please Open The Door.");
        }
      } else {
        console.log("Adhar Card Mandatory.");
        feedback += " but Adhar Card is Mandatory";
      }
    } else {
      console.log("Allowed only age above 50 persons.");
      feedback += "but Allowed only age above 50 persons.";
    }
  } else {
    console.log("Seats Not Avaialble right now.");
    feedback = " Seats Not Avaialble right now.";
  }

  passengerStatus.textContent = feedback;
});