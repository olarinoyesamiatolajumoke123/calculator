// ==============================
// Select Elements
// ==============================

const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const customTip = document.getElementById("customTip");

const tipButtons = document.querySelectorAll(".tip-btn");

const tipAmount = document.getElementById("tipAmount");
const totalAmount = document.getElementById("totalAmount");

const resetBtn = document.getElementById("reset");

// ==============================
// Variables
// ==============================

let selectedTip = 0;

// ==============================
// Tip Button Selection
// ==============================

tipButtons.forEach(button => {

    button.addEventListener("click", () => {

        tipButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedTip = Number(button.dataset.tip);

        customTip.value = "";

        calculate();

    });

});

// ==============================
// Custom Tip
// ==============================

customTip.addEventListener("input", () => {

    tipButtons.forEach(btn => btn.classList.remove("active"));

    selectedTip = Number(customTip.value);

    calculate();

});

// ==============================
// Bill & People Inputs
// ==============================

billInput.addEventListener("input", calculate);

peopleInput.addEventListener("input", calculate);

// ==============================
// Calculate Function
// ==============================

function calculate(){

    const bill = Number(billInput.value);

    const people = Number(peopleInput.value);

    if(bill <= 0 || people <= 0 || selectedTip < 0){

        tipAmount.textContent = "$0.00";
        totalAmount.textContent = "$0.00";

        return;

    }

    const tip = bill * (selectedTip / 100);

    const tipPerPerson = tip / people;

    const totalPerPerson = (bill + tip) / people;

    tipAmount.textContent = `$${tipPerPerson.toFixed(2)}`;

    totalAmount.textContent = `$${totalPerPerson.toFixed(2)}`;

}

// ==============================
// Reset Button
// ==============================

resetBtn.addEventListener("click", () => {

    billInput.value = "";

    peopleInput.value = "";

    customTip.value = "";

    selectedTip = 0;

    tipButtons.forEach(btn => btn.classList.remove("active"));

    tipAmount.textContent = "$0.00";

    totalAmount.textContent = "$0.00";

});