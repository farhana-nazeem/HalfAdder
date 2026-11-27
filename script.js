/**
 * ============================================================
 * HalfAdderLab – script.js
 * Interactive Half Adder Simulator
 *
 * Assignment: Digital Electronics + Data Structures
 * Data Structure: Array (inputs[2])
 *
 * Half Adder Logic:
 *   Sum   = A XOR B  → inputs[0] ^ inputs[1]
 *   Carry = A AND B  → inputs[0] & inputs[1]
 * ============================================================
 */

"use strict";

/* ============================================================
   SECTION 1 – DATA STRUCTURE: Array
   ============================================================

   We store both input signals in a single JavaScript array.
   This demonstrates the use of an array as a data structure.

   Index 0 → Input A
   Index 1 → Input B
*/
let inputs = [0, 0];
//            ^  ^
//            A  B


/* ============================================================
   SECTION 2 – HALF ADDER LOGIC
   ============================================================ */

/**
 * calculate()
 * Computes Sum and Carry from the inputs array.
 *
 * JavaScript bitwise operators:
 *   ^ = XOR  (1 when inputs differ)
 *   & = AND  (1 only when both inputs are 1)
 *
 * @returns {{ sum: number, carry: number }}
 */
function calculate() {
  const A = inputs[0];   // Access Input A using index 0
  const B = inputs[1];   // Access Input B using index 1

  const sum   = A ^ B;   // XOR: gives the Sum bit
  const carry = A & B;   // AND: gives the Carry bit

  return { sum, carry };
}


/* ============================================================
   SECTION 3 – TOGGLE & RESET (HTML onclick handlers)
   ============================================================ */

/**
 * toggleInput(index)
 * Flips inputs[index] between 0 and 1, then refreshes the UI.
 *
 * @param {number} index – 0 for A, 1 for B
 */
function toggleInput(index) {
  // Toggle: 0 becomes 1, 1 becomes 0
  inputs[index] = inputs[index] === 0 ? 1 : 0;
  updateUI();
}

/**
 * resetAll()
 * Resets both inputs to 0 and refreshes the display.
 */
function resetAll() {
  inputs = [0, 0];
  updateUI();
}


/* ============================================================
   SECTION 4 – CENTRAL UI UPDATE
   ============================================================ */

/**
 * updateUI()
 * Called after every state change.
 * Calls all individual update functions together.
 */
function updateUI() {
  const { sum, carry } = calculate();

  updateInputButtons();
  updateOutputLEDs(sum, carry);
  updateTruthTable();
  updateExplanation(sum, carry);
}


/* ============================================================
   SECTION 5 – UPDATE FUNCTIONS
   ============================================================ */

/**
 * updateInputButtons()
 * Refreshes the visual state of the A and B toggle buttons.
 */
function updateInputButtons() {
  const A = inputs[0];
  const B = inputs[1];

  // --- Button A ---
  const btnA = document.getElementById('btn-A');
  const valA = document.getElementById('val-A');
  if (btnA && valA) {
    valA.textContent = A;
    A === 1 ? btnA.classList.add('active') : btnA.classList.remove('active');
  }

  // --- Button B ---
  const btnB = document.getElementById('btn-B');
  const valB = document.getElementById('val-B');
  if (btnB && valB) {
    valB.textContent = B;
    B === 1 ? btnB.classList.add('active') : btnB.classList.remove('active');
  }

  // Binary state display beneath buttons
  const binDisplay = document.getElementById('inputBinDisplay');
  if (binDisplay) {
    binDisplay.textContent = `A=${A}, B=${B}`;
  }
}

/**
 * updateOutputLEDs(sum, carry)
 * Controls the two LED bulbs (SUM and CARRY) in the output card.
 *
 * SUM LED   → glows green when Sum = 1
 * CARRY LED → glows amber when Carry = 1
 */
function updateOutputLEDs(sum, carry) {
  // --- SUM LED ---
  const sumBulb   = document.getElementById('ledSumBulb');
  const sumDigit  = document.getElementById('ledSumDigit');
  const sumStatus = document.getElementById('ledSumStatus');

  if (sumBulb && sumDigit && sumStatus) {
    sumDigit.textContent = sum;
    if (sum === 1) {
      sumBulb.classList.add('on-sum');
      sumStatus.textContent = 'HIGH';
      sumStatus.classList.add('on-sum');
    } else {
      sumBulb.classList.remove('on-sum');
      sumStatus.textContent = 'LOW';
      sumStatus.classList.remove('on-sum');
    }
  }

  // --- CARRY LED ---
  const carryBulb   = document.getElementById('ledCarryBulb');
  const carryDigit  = document.getElementById('ledCarryDigit');
  const carryStatus = document.getElementById('ledCarryStatus');

  if (carryBulb && carryDigit && carryStatus) {
    carryDigit.textContent = carry;
    if (carry === 1) {
      carryBulb.classList.add('on-carry');
      carryStatus.textContent = 'HIGH';
      carryStatus.classList.add('on-carry');
    } else {
      carryBulb.classList.remove('on-carry');
      carryStatus.textContent = 'LOW';
      carryStatus.classList.remove('on-carry');
    }
  }
}

/**
 * updateTruthTable()
 * Highlights the truth table row that matches the current A, B values.
 */
function updateTruthTable() {
  const A = inputs[0];
  const B = inputs[1];
  // Build the row id string, e.g. A=1, B=0 → "tr-10"
  const activeId = `tr-${A}${B}`;

  const allIds = ['tr-00', 'tr-01', 'tr-10', 'tr-11'];
  allIds.forEach(id => {
    const row = document.getElementById(id);
    if (row) {
      id === activeId
        ? row.classList.add('active-row')
        : row.classList.remove('active-row');
    }
  });
}

/**
 * updateExplanation(sum, carry)
 * Updates the plain-language explanation sentence below the LED panel.
 */
function updateExplanation(sum, carry) {
  const A = inputs[0];
  const B = inputs[1];
  const el = document.getElementById('outputExplain');
  if (el) {
    el.innerHTML =
      `A = ${A}, B = ${B} &rarr; ` +
      `Sum = ${A} &oplus; ${B} = <strong>${sum}</strong>, ` +
      `Carry = ${A} &middot; ${B} = <strong>${carry}</strong>`;
  }
}

/* ============================================================
   SECTION 6 – PAGE LOAD INITIALISATION
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  // Render the initial state (all zeros) on page load
  updateUI();
});

