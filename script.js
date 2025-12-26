// EMI Calculator
function calculateEMI() {
  const P = loanAmount.value;
  const R = interestRate.value / 12 / 100;
  const N = loanTenure.value * 12;

  if (!P || !R || !N) {
    alert("Please enter all EMI values");
    return;
  }

  const EMI =
    (P * R * Math.pow(1 + R, N)) /
    (Math.pow(1 + R, N) - 1);

  emiResult.innerText = "Monthly EMI: ₹" + EMI.toFixed(2);
}

// GST Calculator
function calculateGST() {
  const amount = gstAmount.value;
  const rate = gstRate.value;

  if (!amount || !rate) {
    alert("Please enter GST values");
    return;
  }

  const gst = (amount * rate) / 100;
  const total = Number(amount) + gst;

  gstResult.innerText =
    "GST: ₹" + gst.toFixed(2) + " | Total: ₹" + total.toFixed(2);
}

// Tax Calculator (India – Basic)
function calculateTax() {
  const inc = income.value;
  let tax = 0;

  if (!inc) {
    alert("Please enter income");
    return;
  }

  if (inc <= 250000) tax = 0;
  else if (inc <= 500000) tax = (inc - 250000) * 0.05;
  else if (inc <= 1000000)
    tax = 12500 + (inc - 500000) * 0.2;
  else
    tax = 112500 + (inc - 1000000) * 0.3;

  taxResult.innerText = "Estimated Tax: ₹" + tax.toFixed(2);
}
