import { getTodos } from "./jsonplaceholderapi.js";

const todoList = document.getElementById("todoList");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");

let todos = [];

async function loadTodos() {

    loading.textContent = "Loading todos...";
    errorMessage.textContent = "";

    try {

        todos = await getTodos();

        renderTodos(todos);

        loading.textContent =
            `${todos.length} todos loaded`;

    } catch (error) {

        loading.textContent = "";

        errorMessage.textContent =
            "Failed to load data from API.";
    }
}


function renderTodos(data) {

    todoList.innerHTML = "";

    data.forEach(todo => {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>#${todo.id}</strong>
            ${todo.title}
            <span>
                ${todo.completed ? "✅ Completed" : "⏳ Pending"}
            </span>
        `;

        todoList.appendChild(li);
    });
}


searchInput.addEventListener("input", () => {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredTodos =
        todos.filter(todo =>
            todo.title.toLowerCase()
                .includes(searchText)
        );

    renderTodos(filteredTodos);
});


loadTodos();