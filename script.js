const currentInput = document.getElementById("current");
const goalInput = document.getElementById("goal");
const dailySelect = document.getElementById("daily");
const resultsBox = document.getElementById("results");
const progressFill = document.getElementById("progress-fill");
const percentText = document.getElementById("percent-text");

function updatePlanner() {
  const current = Math.max(0, Number(currentInput.value) || 0);
  const goal = Math.max(1, Number(goalInput.value) || 1);
  const daily = Math.max(1, Number(dailySelect.value) || 15);

  const percentage = Math.min(100, Math.round((current / goal) * 100));
  progressFill.style.width = `${percentage}%`;
  percentText.textContent = `${percentage}%`;

  const remaining = goal - current;

  if (remaining <= 0) {
    resultsBox.innerHTML = `✨ You already have enough candles! <strong>${current - goal}</strong> spare candles left.`;
    return;
  }

  const daysNeeded = Math.ceil(remaining / daily);
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + daysNeeded);

  const formattedDate = targetDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  resultsBox.innerHTML = `
    You need <strong>${remaining}</strong> more candles.<br/>
    At <strong>${daily}/day</strong>, you'll reach your goal in <strong>${daysNeeded} ${daysNeeded === 1 ? "day" : "days"}</strong> (${formattedDate}).
  `;
}

[currentInput, goalInput, dailySelect].forEach((el) =>
  el.addEventListener("input", updatePlanner)
);

updatePlanner();
