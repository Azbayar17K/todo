const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function (e) {
 if (e.key === "Enter") addTask();
});
function addTask() {
 const text = input.value.trim();
 if (text === "") return;
 const li = document.createElement("li");
 const span = document.createElement("span");
 span.textContent = text;
 span.onclick = () => li.classList.toggle("done");
 const del = document.createElement("button");
 del.textContent = "X";
 del.className = "delete";
 del.onclick = () => li.remove();
 li.appendChild(span);
 li.appendChild(del);
 list.appendChild(li);
 input.value = "";
}