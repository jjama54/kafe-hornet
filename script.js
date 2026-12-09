const knapp = document.querySelector(".booking-form button");
const formular = document.querySelector(".booking-form");
const meddelande = document.getElementById("confirmation");

//lyssna på events, kolla om formuläret har skickats in
knapp.addEventListener("click", function (event) {
  event.preventDefault();

  // dölj formuläret efter det har skickats in
  formular.style.display = "none";
  // visa meddelandet efter formuläret har skickats in
  meddelande.style.display = "block";
});
