// Without this script the four views and the answer simply all show. With it, the answer waits to be connected.
const table = document.getElementById("table");
const join = document.getElementById("join");
const answer = document.getElementById("answer");
const text = [...answer.childNodes];
const set = (on) => {
  table.classList.toggle("joined", on);
  join.textContent = on ? "Pull them apart" : "Connect them";
  answer.replaceChildren(...(on ? text : []));
};
join.hidden = false;
table.classList.add("live");
set(false);
join.addEventListener("click", () => set(!table.classList.contains("joined")));
