// Without this script both numbers simply show. With it, you fix the report.
const report = document.getElementById("report");
const fix = document.getElementById("fix");
const result = document.getElementById("result");
const line = (cls, text) => { const p = document.createElement("p"); p.className = cls; p.textContent = text; return p; };
let fixed = false;
const show = () => {
  report.classList.toggle("fixed", fixed);
  fix.textContent = fixed ? "Show the 21 days again" : "See how I got it to 3 days";
  result.replaceChildren(line("big", fixed ? "3 days." : "21 days."), line("", fixed ? "I pasted the data into one sheet and let one formula look up the rest." : "Every square is a day a client waited. Somebody was filling in the spreadsheet by hand."));
};
fix.hidden = false;
fix.addEventListener("click", () => { fixed = !fixed; show(); });
show();
