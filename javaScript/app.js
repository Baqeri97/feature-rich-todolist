// backGround bubble
particlesJS.load("particles-js", "../particlesjs-config.json", () => {
     console.log('callback - particles.js config loaded');
});

window.addEventListener("DOMContentLoaded", () => {
    let todos = localStorage.getItem("todos") ? JSON.parse(localStorage.getItem("todos")) : [];
    const ol = document.querySelector("ol");
    const subBtn = document.querySelector(".submit");
    const taskInput = document.querySelector(".taskinput");
    const datePick = document.querySelector("#myDatePickr");

    function createTaskElement(task) {
        const li = document.createElement("li");
        li.setAttribute("draggable", "true");
        li.innerHTML = `<div class=\"task\">
                    <div class=\"txt\">
                        <span class=\"taskOutput\">${task.item}</span>
                        <span class=\"dateOutPut\">${task.date}</span>
                    </div>
                    <div class=\"state\">
                        <button class=\"done\" type=\"submit\"><i class=\"fa-solid fa-check\"></i></button>
                        <button class=\"delete\" type=\"submit\"><i class=\"fa-regular fa-trash-can\"></i></button>
                    </div>
                </div>`;
        if (task.isCompeleted) {
            li.classList.add("doneTask");
        }
        li.addEventListener("dragstart", () => {
            li.classList.add("dragging");
        });
        li.addEventListener("dragend", () => {
            li.classList.remove("dragging");
        });
        const doneBtn = li.querySelector(".done");
        doneBtn.addEventListener("click", () => {
            task.isCompeleted = !task.isCompeleted;
            if (task.isCompeleted) {
                li.classList.add("doneTask");
            } else {
                li.classList.remove("doneTask");
            }
            localStorage.setItem("todos", JSON.stringify(todos));
        });
        const deleteBtn = li.querySelector(".delete");
        deleteBtn.addEventListener("click", () => {
            li.remove();
            const index = todos.indexOf(task);
            if (index > -1) {
                todos.splice(index, 1);
                localStorage.setItem("todos", JSON.stringify(todos));
            }
        });
        return li;
    }

    function renderTasks(filteredTasks) {
        ol.innerHTML = "";
        filteredTasks.forEach(task => {
            const li = createTaskElement(task);
            ol.appendChild(li);
        });
    }

    // Drag & drop
    ol.addEventListener("dragover", (e) => {
        e.preventDefault();
        const draggingItem = document.querySelector(".dragging");
        if (draggingItem) {
            const cards = [...ol.querySelectorAll("li")];
            const currentCard = e.target.closest('li');
            if (currentCard && currentCard !== draggingItem) {
                if (cards.indexOf(draggingItem) < cards.indexOf(currentCard)) {
                    currentCard.after(draggingItem);
                } else {
                    currentCard.before(draggingItem);
                }
            }
        }
    });

    // time input setting
    flatpickr("#myDatePickr" , {
        dateFormat: "m-d H:i",
        defaultDate: "",
        enableTime: true,
        timeFormat: "H:i",
        time_24hr: true,
        altFormat: "F j , Y  H:i"
    });

    // Add new task
    subBtn.addEventListener("click", () => {
        const item = taskInput.value.trim();
        const time = datePick.value.trim();
        if (item && time) {
            const currentTask = {
                item: item,
                date: time,
                isCompeleted: false
            };
            todos.push(currentTask);
            localStorage.setItem("todos", JSON.stringify(todos));
            renderTasks(todos);
            taskInput.value = "";
            datePick.value = "";
        }
    });

    // فیلتر unified برای دسکتاپ و موبایل
    document.querySelectorAll('.filterBtn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.filterBtn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (btn.classList.contains('filterAll')) {
                renderTasks(todos);
            } else if (btn.classList.contains('filterActive')) {
                renderTasks(todos.filter(task => !task.isCompeleted));
            } else if (btn.classList.contains('filterDone')) {
                renderTasks(todos.filter(task => task.isCompeleted));
            } else if (btn.classList.contains('filterDate')) {
                renderTasks([...todos].sort((a, b) => new Date(a.date) - new Date(b.date)));
            }
        });
    });

    // نمایش اولیه تسک‌ها و فعال کردن دکمه all
    document.querySelectorAll('.filterBtn').forEach(b => b.classList.remove('active'));
    const allBtn = document.querySelector('.filterAll');
    if (allBtn) allBtn.classList.add('active');
    renderTasks(todos);
});

// فیلتر منو (bars)
var barBtn = document.querySelector(".bars");
var filterMenu = document.querySelector(".filter");
if(barBtn && filterMenu) {
    barBtn.addEventListener("click", (e) => {
        if (filterMenu.style.display === "flex") {
            filterMenu.style.display = "none";
        } else {
            filterMenu.style.display = "flex";
        }
    });
    document.addEventListener("click", (e) => {
        if (!filterMenu.contains(e.target) && !barBtn.contains(e.target)) {
            filterMenu.style.display = "none";
        }
    });
}

