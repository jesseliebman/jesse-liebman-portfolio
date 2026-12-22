// Without this script both numbers and every job simply show. With it, you fix the report and light the moon.
const report = document.getElementById("report");
const fix = document.getElementById("fix");
const result = document.getElementById("result");
const line = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; return p; };
let fixed = false;
const show = () => {
  report.classList.toggle("fixed", fixed);
  fix.textContent = fixed ? "Put it back" : "Fix the report";
  result.replaceChildren(line("big", fixed ? "15 minutes." : "21 days."), line("", fixed ? "Same report. Three weeks back, every time somebody needs one." : "Every square is a day of waiting."));
};
fix.hidden = false;
fix.addEventListener("click", () => { fixed = !fixed; show(); });
show();

const quest = document.getElementById("quest");
const goal = document.getElementById("goal");
const jobs = [...quest.querySelectorAll(".jobs li")].map((li) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = li.textContent;
  b.setAttribute("aria-pressed", "false");
  li.replaceChildren(b);
  b.addEventListener("click", () => {
    b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"));
    const done = jobs.filter((j) => j.getAttribute("aria-pressed") === "true").length;
    quest.dataset.done = done;
    const left = jobs.length - done;
    goal.textContent = left ? `${left} ${left === 1 ? "job" : "jobs"} until ice skating` : "Get your skates!";
  });
  return b;
});
quest.dataset.done = 0;
goal.textContent = `${jobs.length} jobs until ice skating`;
