function calculateBudget() {
  const income = parseFloat(document.getElementById("income").value);
  const rent = parseFloat(document.getElementById("rent").value);
  const food = parseFloat(document.getElementById("food").value);
  const transport = parseFloat(document.getElementById("transport").value);
  const utilities = parseFloat(document.getElementById("utilities").value);
  const others = parseFloat(document.getElementById("others").value);

  const totalExpenses = rent + food + transport + utilities + others;
  const savings = income - totalExpenses;

  let message = "";
  if (savings > 0) {
    message = "🎉 Great! You're saving ₹" + savings.toFixed(2) + " this month.";
  } else if (savings === 0) {
    message = "⚠️ You're breaking even. Try to cut a little from expenses.";
  } else {
    message = "❌ You're overspending by ₹" + Math.abs(savings).toFixed(2) + ". Try to reduce expenses.";
  }

  document.getElementById("resultBox").innerHTML = `
    <p><strong>Total Expenses:</strong> ₹${totalExpenses.toFixed(2)}</p>
    <p><strong>Savings:</strong> ₹${savings.toFixed(2)}</p>
    <p>${message}</p>
  `;
}
