const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const themeToggle = document.getElementById("themeToggle");

let habits = JSON.parse(localStorage.getItem("habits_v2")) || [];

function save() {
  localStorage.setItem("habits_v2", JSON.stringify(habits));
}

/* --- DARK / LIGHT MODE --- */
document.body.dataset.theme = localStorage.getItem("theme") || "dark";

themeToggle.onclick = () => {
  document.body.dataset.theme =
    document.body.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", document.body.dataset.theme);
};

/* --- GET CURRENT YEAR + MONTH --- */
const now = new Date();
let year = now.getFullYear();
let month = now.getMonth(); // 0-11

/* --- RENDER HABITS --- */
function renderHabits() {
  habitList.innerHTML = "";

  habits.forEach((habit, index) => {
    let card = document.createElement("div");
    card.classList.add("habit");

    card.innerHTML = `
      <div class="habit-header">
        <strong>${habit.name}</strong>
        <button onclick="deleteHabit(${index})">✖</button>
      </div>
    `;

    /* --- CALENDAR GRID --- */
    let cal = document.createElement("div");
    cal.classList.add("calendar");

    let daysInMonth = new Date(year, month + 1, 0).getDate();

    let completions = habit.completions || [];

    for (let d = 1; d <= daysInMonth; d++) {
      let dateStr = `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;

      let cell = document.createElement("div");
      cell.classList.add("day");
      cell.textContent = d;

      if (completions.includes(dateStr)) {
        cell.classList.add("done");
      }

      cell.onclick = () => toggleDay(index, dateStr);

      cal.appendChild(cell);
    }

    card.appendChild(cal);

    /* --- PROGRESS BAR --- */
    let count = completions.length;
    let percent = Math.round((count / daysInMonth) * 100);

    let barContainer = document.createElement("div");
    barContainer.classList.add("progress-container");

    let bar = document.createElement("div");
    bar.classList.add("progress-bar");
    bar.style.width = percent + "%";

    barContainer.appendChild(bar);
    card.appendChild(barContainer);

    /* --- TOTAL STATS --- */
    let stats = document.createElement("div");
    stats.classList.add("total-stats");
    stats.textContent = `Completed: ${count} / ${daysInMonth} days (${percent}%)`;

    card.appendChild(stats);

    habitList.appendChild(card);
  });
}

/* --- TOGGLE DAY COMPLETION --- */
function toggleDay(habitIndex, dateStr) {
  let habit = habits[habitIndex];

  if (!habit.completions.includes(dateStr)) {
    habit.completions.push(dateStr);
  } else {
    habit.completions = habit.completions.filter(d => d !== dateStr);
  }

  save();
  renderHabits();
}

/* --- ADD HABIT --- */
habitForm.addEventListener("submit", e => {
  e.preventDefault();

  const name = habitInput.value.trim();
  if (!name) return;

  habits.push({
    name,
    completions: []
  });

  habitInput.value = "";
  save();
  renderHabits();
});

/* --- DELETE HABIT --- */
function deleteHabit(i) {
  habits.splice(i, 1);
  save();
  renderHabits();
}

/* --- INITIAL RENDER --- */
renderHabits();